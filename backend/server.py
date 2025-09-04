from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
import uuid
from datetime import datetime, timedelta
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, EmailStr
from passlib.context import CryptContext
from jose import JWTError, jwt
import bcrypt
import socketio
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'wishloop_db')]

# Security setup
SECRET_KEY = os.environ.get("SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Stripe setup
STRIPE_API_KEY = os.environ.get('STRIPE_API_KEY')

# Create FastAPI app
app = FastAPI(title="WishLoop API", version="1.0.0")
api_router = APIRouter(prefix="/api")

# Socket.IO setup
sio = socketio.AsyncServer(cors_allowed_origins="*", async_mode='asgi')
socket_app = socketio.ASGIApp(sio)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Pydantic Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    username: str
    full_name: str
    avatar_base64: Optional[str] = None
    subscription_tier: str = "dreamer"  # dreamer or magition
    language: str = "en"  # en or uk
    theme: str = "yellow"  # yellow or matcha
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    full_name: str
    password: str
    language: str = "en"
    theme: str = "yellow"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
    full_name: Optional[str] = None
    avatar_base64: Optional[str] = None
    language: Optional[str] = None
    theme: Optional[str] = None

class Token(BaseModel):
    access_token: str
    token_type: str
    user: User

class WishlistItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: Optional[str] = None
    price: Optional[float] = None
    currency: str = "USD"
    image_base64: Optional[str] = None
    url: Optional[str] = None
    purchased: bool = False
    purchased_by: Optional[str] = None
    purchased_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class WishlistItemCreate(BaseModel):
    name: str
    description: Optional[str] = None
    price: Optional[float] = None
    currency: str = "USD"
    image_base64: Optional[str] = None
    url: Optional[str] = None

class Collaborator(BaseModel):
    user_id: str
    username: str
    email: str
    permission: str = "view"  # view, edit, admin
    added_at: datetime = Field(default_factory=datetime.utcnow)

class Wishlist(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    title: str
    description: Optional[str] = None
    category: Optional[str] = None  # birthday, holiday, wedding, etc.
    privacy: str = "private"  # private, public, friends
    items: List[WishlistItem] = []
    collaborators: List[Collaborator] = []
    share_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class WishlistCreate(BaseModel):
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    privacy: str = "private"

class WishlistUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    privacy: Optional[str] = None

class PaymentTransaction(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    email: Optional[str] = None
    session_id: str
    payment_id: Optional[str] = None
    amount: float
    currency: str
    payment_status: str = "pending"
    status: str = "initiated"
    metadata: Dict[str, Any] = {}
    wishlist_id: Optional[str] = None
    item_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    wishlist_id: str
    user_id: str
    username: str
    message: str
    message_type: str = "text"  # text, image, system
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Utility functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=401,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user = await db.users.find_one({"id": user_id})
    if user is None:
        raise credentials_exception
    return User(**user)

# Authentication routes
@api_router.post("/auth/register", response_model=Token)
async def register(user_data: UserCreate):
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    existing_username = await db.users.find_one({"username": user_data.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    user = User(
        email=user_data.email,
        username=user_data.username,
        full_name=user_data.full_name,
        language=user_data.language,
        theme=user_data.theme
    )
    
    user_dict = user.dict()
    user_dict["hashed_password"] = hashed_password
    
    await db.users.insert_one(user_dict)
    
    # Create access token
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.id}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@api_router.post("/auth/login", response_model=Token)
async def login(login_data: UserLogin):
    user_doc = await db.users.find_one({"email": login_data.email})
    if not user_doc or not verify_password(login_data.password, user_doc["hashed_password"]):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    user = User(**{k: v for k, v in user_doc.items() if k != "hashed_password"})
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.id}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user": user}

@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@api_router.put("/auth/me", response_model=User)
async def update_me(user_update: UserUpdate, current_user: User = Depends(get_current_user)):
    update_data = user_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    await db.users.update_one({"id": current_user.id}, {"$set": update_data})
    
    updated_user = await db.users.find_one({"id": current_user.id})
    return User(**{k: v for k, v in updated_user.items() if k != "hashed_password"})

# Wishlist routes
@api_router.post("/wishlists", response_model=Wishlist)
async def create_wishlist(wishlist_data: WishlistCreate, current_user: User = Depends(get_current_user)):
    wishlist = Wishlist(
        user_id=current_user.id,
        title=wishlist_data.title,
        description=wishlist_data.description,
        category=wishlist_data.category,
        privacy=wishlist_data.privacy,
        share_url=f"/share/{str(uuid.uuid4())}"
    )
    
    await db.wishlists.insert_one(wishlist.dict())
    return wishlist

@api_router.get("/wishlists", response_model=List[Wishlist])
async def get_my_wishlists(current_user: User = Depends(get_current_user)):
    wishlists = await db.wishlists.find({"user_id": current_user.id}).to_list(100)
    return [Wishlist(**w) for w in wishlists]

@api_router.get("/wishlists/{wishlist_id}", response_model=Wishlist)
async def get_wishlist(wishlist_id: str, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    # Check if user has access (owner or collaborator)
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id for c in wishlist.get("collaborators", []))
        if not is_collaborator and wishlist["privacy"] == "private":
            raise HTTPException(status_code=403, detail="Access denied")
    
    return Wishlist(**wishlist)

@api_router.put("/wishlists/{wishlist_id}", response_model=Wishlist)
async def update_wishlist(wishlist_id: str, wishlist_update: WishlistUpdate, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id, "user_id": current_user.id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    update_data = wishlist_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    await db.wishlists.update_one({"id": wishlist_id}, {"$set": update_data})
    
    updated_wishlist = await db.wishlists.find_one({"id": wishlist_id})
    return Wishlist(**updated_wishlist)

@api_router.delete("/wishlists/{wishlist_id}")
async def delete_wishlist(wishlist_id: str, current_user: User = Depends(get_current_user)):
    result = await db.wishlists.delete_one({"id": wishlist_id, "user_id": current_user.id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    return {"message": "Wishlist deleted successfully"}

# Wishlist items routes
@api_router.post("/wishlists/{wishlist_id}/items", response_model=WishlistItem)
async def add_wishlist_item(wishlist_id: str, item_data: WishlistItemCreate, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    # Check if user has edit access
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id and c["permission"] in ["edit", "admin"] 
                            for c in wishlist.get("collaborators", []))
        if not is_collaborator:
            raise HTTPException(status_code=403, detail="Access denied")
    
    item = WishlistItem(**item_data.dict())
    
    await db.wishlists.update_one(
        {"id": wishlist_id},
        {"$push": {"items": item.dict()}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return item

@api_router.put("/wishlists/{wishlist_id}/items/{item_id}", response_model=WishlistItem)
async def update_wishlist_item(wishlist_id: str, item_id: str, item_data: WishlistItemCreate, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    # Check if user has edit access
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id and c["permission"] in ["edit", "admin"] 
                            for c in wishlist.get("collaborators", []))
        if not is_collaborator:
            raise HTTPException(status_code=403, detail="Access denied")
    
    # Update the item in the array
    update_data = item_data.dict()
    
    await db.wishlists.update_one(
        {"id": wishlist_id, "items.id": item_id},
        {"$set": {f"items.$": {**update_data, "id": item_id}}}
    )
    
    return WishlistItem(**{**update_data, "id": item_id})

@api_router.delete("/wishlists/{wishlist_id}/items/{item_id}")
async def delete_wishlist_item(wishlist_id: str, item_id: str, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    # Check if user has edit access
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id and c["permission"] in ["edit", "admin"] 
                            for c in wishlist.get("collaborators", []))
        if not is_collaborator:
            raise HTTPException(status_code=403, detail="Access denied")
    
    await db.wishlists.update_one(
        {"id": wishlist_id},
        {"$pull": {"items": {"id": item_id}}, "$set": {"updated_at": datetime.utcnow()}}
    )
    
    return {"message": "Item deleted successfully"}

# Collaborator routes
@api_router.post("/wishlists/{wishlist_id}/collaborators")
async def add_collaborator(wishlist_id: str, email: str, permission: str = "view", current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id, "user_id": current_user.id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found or access denied")
    
    # Find user by email
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check if already a collaborator
    existing_collaborator = any(c["user_id"] == user["id"] for c in wishlist.get("collaborators", []))
    if existing_collaborator:
        raise HTTPException(status_code=400, detail="User is already a collaborator")
    
    collaborator = Collaborator(
        user_id=user["id"],
        username=user["username"],
        email=user["email"],
        permission=permission
    )
    
    await db.wishlists.update_one(
        {"id": wishlist_id},
        {"$push": {"collaborators": collaborator.dict()}}
    )
    
    return {"message": "Collaborator added successfully"}

@api_router.delete("/wishlists/{wishlist_id}/collaborators/{user_id}")
async def remove_collaborator(wishlist_id: str, user_id: str, current_user: User = Depends(get_current_user)):
    wishlist = await db.wishlists.find_one({"id": wishlist_id, "user_id": current_user.id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found or access denied")
    
    await db.wishlists.update_one(
        {"id": wishlist_id},
        {"$pull": {"collaborators": {"user_id": user_id}}}
    )
    
    return {"message": "Collaborator removed successfully"}

# Payment routes
@api_router.post("/payments/checkout", response_model=CheckoutSessionResponse)
async def create_checkout_session(
    request: Request,
    wishlist_id: str,
    item_id: str,
    origin_url: str,
    current_user: User = Depends(get_current_user)
):
    # Get wishlist and item
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    item = next((item for item in wishlist["items"] if item["id"] == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    if item.get("purchased"):
        raise HTTPException(status_code=400, detail="Item already purchased")
    
    # Setup Stripe
    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Create checkout session
    success_url = f"{origin_url}/payment/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{origin_url}/payment/cancel"
    
    checkout_request = CheckoutSessionRequest(
        amount=float(item["price"]),
        currency=item.get("currency", "USD"),
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "user_id": current_user.id,
            "wishlist_id": wishlist_id,
            "item_id": item_id,
            "type": "item_purchase"
        }
    )
    
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Create payment transaction record
    transaction = PaymentTransaction(
        user_id=current_user.id,
        email=current_user.email,
        session_id=session.session_id,
        amount=float(item["price"]),
        currency=item.get("currency", "USD"),
        metadata=checkout_request.metadata,
        wishlist_id=wishlist_id,
        item_id=item_id,
        status="initiated",
        payment_status="pending"
    )
    
    await db.payment_transactions.insert_one(transaction.dict())
    
    return session

@api_router.get("/payments/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_payment_status(session_id: str):
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
    status = await stripe_checkout.get_checkout_status(session_id)
    
    # Update transaction record
    transaction = await db.payment_transactions.find_one({"session_id": session_id})
    if transaction and transaction["payment_status"] != "paid":
        update_data = {
            "payment_status": status.payment_status,
            "status": status.status,
            "updated_at": datetime.utcnow()
        }
        
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": update_data}
        )
        
        # If payment successful, mark item as purchased
        if status.payment_status == "paid":
            await db.wishlists.update_one(
                {"id": transaction["wishlist_id"], "items.id": transaction["item_id"]},
                {"$set": {
                    "items.$.purchased": True,
                    "items.$.purchased_by": transaction["user_id"],
                    "items.$.purchased_at": datetime.utcnow()
                }}
            )
    
    return status

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url="")
    webhook_response = await stripe_checkout.handle_webhook(body, signature)
    
    # Update transaction based on webhook
    if webhook_response.session_id:
        await db.payment_transactions.update_one(
            {"session_id": webhook_response.session_id},
            {"$set": {
                "payment_status": webhook_response.payment_status,
                "updated_at": datetime.utcnow()
            }}
        )
    
    return {"received": True}

# Chat routes
@api_router.get("/wishlists/{wishlist_id}/messages", response_model=List[ChatMessage])
async def get_wishlist_messages(wishlist_id: str, current_user: User = Depends(get_current_user)):
    # Check access to wishlist
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id for c in wishlist.get("collaborators", []))
        if not is_collaborator and wishlist["privacy"] == "private":
            raise HTTPException(status_code=403, detail="Access denied")
    
    messages = await db.chat_messages.find({"wishlist_id": wishlist_id}).sort("created_at", 1).to_list(100)
    return [ChatMessage(**m) for m in messages]

@api_router.post("/wishlists/{wishlist_id}/messages", response_model=ChatMessage)
async def send_message(wishlist_id: str, message: str, current_user: User = Depends(get_current_user)):
    # Check access to wishlist
    wishlist = await db.wishlists.find_one({"id": wishlist_id})
    if not wishlist:
        raise HTTPException(status_code=404, detail="Wishlist not found")
    
    if wishlist["user_id"] != current_user.id:
        is_collaborator = any(c["user_id"] == current_user.id for c in wishlist.get("collaborators", []))
        if not is_collaborator:
            raise HTTPException(status_code=403, detail="Access denied")
    
    chat_message = ChatMessage(
        wishlist_id=wishlist_id,
        user_id=current_user.id,
        username=current_user.username,
        message=message
    )
    
    await db.chat_messages.insert_one(chat_message.dict())
    
    # Emit to socket.io room
    await sio.emit('new_message', chat_message.dict(), room=f'wishlist_{wishlist_id}')
    
    return chat_message

# Socket.IO events
@sio.event
async def connect(sid, environ):
    logger.info(f'Client {sid} connected')

@sio.event
async def disconnect(sid):
    logger.info(f'Client {sid} disconnected')

@sio.event
async def join_wishlist(sid, data):
    wishlist_id = data.get('wishlist_id')
    if wishlist_id:
        await sio.enter_room(sid, f'wishlist_{wishlist_id}')
        logger.info(f'Client {sid} joined wishlist {wishlist_id}')

@sio.event
async def leave_wishlist(sid, data):
    wishlist_id = data.get('wishlist_id')
    if wishlist_id:
        await sio.leave_room(sid, f'wishlist_{wishlist_id}')
        logger.info(f'Client {sid} left wishlist {wishlist_id}')

# Public routes for sharing
@api_router.get("/public/wishlists/{share_url}")
async def get_shared_wishlist(share_url: str):
    wishlist = await db.wishlists.find_one({"share_url": f"/share/{share_url}"})
    if not wishlist or wishlist["privacy"] == "private":
        raise HTTPException(status_code=404, detail="Wishlist not found or private")
    
    return Wishlist(**wishlist)

# Health check
@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "WishLoop API"}

# Include API router
app.include_router(api_router)

# Mount Socket.IO app
app.mount("/socket.io", socket_app)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()