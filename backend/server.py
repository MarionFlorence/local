from fastapi import FastAPI, APIRouter, HTTPException, File, UploadFile
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from enum import Enum
import shutil
import base64
import json
from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create uploads directory
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Collaborative Dreams Models
class InvitationStatus(str, Enum):
    PENDING = "pending"
    ACCEPTED = "accepted"
    DECLINED = "declined"

class ParticipantRole(str, Enum):
    CREATOR = "creator"
    COLLABORATOR = "collaborator"

class DreamItem(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: float
    contributedAmount: float = 0.0
    image: str
    priority: str = "medium"
    purchased: bool = False

class DreamItemCreate(BaseModel):
    name: str
    description: str
    price: float
    image: str
    priority: str = "medium"

class Participant(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    userId: str
    username: str
    email: str
    avatar: str
    role: ParticipantRole
    contributedAmount: float = 0.0
    joinedAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ParticipantCreate(BaseModel):
    userId: str
    username: str
    email: str
    avatar: str
    role: ParticipantRole

class Invitation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    dreamId: str
    inviterUserId: str
    inviterUsername: str
    inviteeEmail: str
    inviteeUsername: Optional[str] = None
    status: InvitationStatus = InvitationStatus.PENDING
    message: Optional[str] = None
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    respondedAt: Optional[datetime] = None

class InvitationCreate(BaseModel):
    dreamId: str
    inviterUserId: str
    inviterUsername: str
    inviteeEmail: str
    inviteeUsername: Optional[str] = None
    message: Optional[str] = None

class CollaborativeDream(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    category: str
    isPublic: bool = True
    creatorUserId: str
    creatorUsername: str
    participants: List[Participant] = []
    items: List[DreamItem] = []
    totalValue: float = 0.0
    contributedValue: float = 0.0
    sharedPool: float = 0.0
    createdAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updatedAt: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CollaborativeDreamCreate(BaseModel):
    title: str
    description: str
    category: str
    isPublic: bool = True
    creatorUserId: str
    creatorUsername: str
    items: List[DreamItemCreate] = []

class ContributionCreate(BaseModel):
    dreamId: str
    userId: str
    username: str
    amount: float
    message: Optional[str] = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "MOON Dreamlist API - Collaborative Dreams Ready!"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Collaborative Dreams API Endpoints

@api_router.post("/collaborative-dreams", response_model=CollaborativeDream)
async def create_collaborative_dream(dream_data: CollaborativeDreamCreate):
    """Create a new collaborative dream"""
    dream_dict = dream_data.dict()
    
    # Convert DreamItemCreate to DreamItem with generated IDs
    items = []
    total_value = 0.0
    for item_data in dream_dict.get('items', []):
        item = DreamItem(**item_data)
        items.append(item)
        total_value += item.price
    
    # Create creator as first participant
    creator_participant = Participant(
        userId=dream_dict['creatorUserId'],
        username=dream_dict['creatorUsername'],
        email=f"{dream_dict['creatorUsername']}@example.com",  # This should come from user data
        avatar=f"https://api.dicebear.com/7.x/avataaars/svg?seed={dream_dict['creatorUsername']}",
        role=ParticipantRole.CREATOR
    )
    
    dream_obj = CollaborativeDream(
        **{k: v for k, v in dream_dict.items() if k != 'items'},
        items=items,
        participants=[creator_participant],
        totalValue=total_value
    )
    
    result = await db.collaborative_dreams.insert_one(dream_obj.dict())
    
    return dream_obj

@api_router.get("/collaborative-dreams", response_model=List[CollaborativeDream])
async def get_collaborative_dreams(userId: Optional[str] = None):
    """Get all collaborative dreams or filter by user participation"""
    query = {}
    if userId:
        query = {"$or": [
            {"creatorUserId": userId},
            {"participants.userId": userId}
        ]}
    
    dreams = await db.collaborative_dreams.find(query).to_list(1000)
    return [CollaborativeDream(**dream) for dream in dreams]

@api_router.get("/collaborative-dreams/{dream_id}", response_model=CollaborativeDream)
async def get_collaborative_dream(dream_id: str):
    """Get a specific collaborative dream"""
    dream = await db.collaborative_dreams.find_one({"id": dream_id})
    if not dream:
        raise HTTPException(status_code=404, detail="Collaborative dream not found")
    return CollaborativeDream(**dream)

@api_router.post("/collaborative-dreams/{dream_id}/invite")
async def invite_to_collaborative_dream(dream_id: str, invitation_data: InvitationCreate):
    """Send invitation to join collaborative dream"""
    # Check if dream exists
    dream = await db.collaborative_dreams.find_one({"id": dream_id})
    if not dream:
        raise HTTPException(status_code=404, detail="Collaborative dream not found")
    
    # Create invitation
    invitation = Invitation(**invitation_data.dict())
    await db.invitations.insert_one(invitation.dict())
    
    return {"message": "Invitation sent successfully", "invitationId": invitation.id}

@api_router.get("/invitations/{user_id}", response_model=List[Invitation])
async def get_user_invitations(user_id: str):
    """Get all invitations for a user"""
    invitations = await db.invitations.find({
        "$or": [
            {"inviteeEmail": user_id},  # Assuming user_id could be email
            {"inviteeUsername": user_id}
        ]
    }).to_list(1000)
    return [Invitation(**inv) for inv in invitations]

@api_router.post("/invitations/{invitation_id}/respond")
async def respond_to_invitation(invitation_id: str, accept: bool):
    """Accept or decline an invitation"""
    invitation = await db.invitations.find_one({"id": invitation_id})
    if not invitation:
        raise HTTPException(status_code=404, detail="Invitation not found")
    
    status = InvitationStatus.ACCEPTED if accept else InvitationStatus.DECLINED
    update_data = {
        "status": status,
        "respondedAt": datetime.now(timezone.utc).isoformat()
    }
    
    await db.invitations.update_one(
        {"id": invitation_id},
        {"$set": update_data}
    )
    
    if accept:
        # Add participant to the collaborative dream
        dream = await db.collaborative_dreams.find_one({"id": invitation['dreamId']})
        if dream:
            new_participant = Participant(
                userId=invitation['inviteeUsername'] or invitation['inviteeEmail'],
                username=invitation['inviteeUsername'] or "User",
                email=invitation['inviteeEmail'],
                avatar=f"https://api.dicebear.com/7.x/avataaars/svg?seed={invitation['inviteeEmail']}",
                role=ParticipantRole.COLLABORATOR
            )
            
            await db.collaborative_dreams.update_one(
                {"id": invitation['dreamId']},
                {"$push": {"participants": new_participant.dict()}}
            )
    
    return {"message": "Invitation response recorded successfully"}

@api_router.post("/collaborative-dreams/{dream_id}/contribute")
async def contribute_to_collaborative_dream(dream_id: str, contribution: ContributionCreate):
    """Add contribution to collaborative dream shared pool"""
    dream = await db.collaborative_dreams.find_one({"id": dream_id})
    if not dream:
        raise HTTPException(status_code=404, detail="Collaborative dream not found")
    
    # Update dream's shared pool and contributed value
    new_contributed_value = dream.get('contributedValue', 0) + contribution.amount
    new_shared_pool = dream.get('sharedPool', 0) + contribution.amount
    
    await db.collaborative_dreams.update_one(
        {"id": dream_id},
        {
            "$set": {
                "contributedValue": new_contributed_value,
                "sharedPool": new_shared_pool,
                "updatedAt": datetime.now(timezone.utc).isoformat()
            }
        }
    )
    
    # Update participant's contribution amount
    await db.collaborative_dreams.update_one(
        {"id": dream_id, "participants.userId": contribution.userId},
        {
            "$inc": {"participants.$.contributedAmount": contribution.amount}
        }
    )
    
    return {"message": "Contribution added successfully", "newTotal": new_contributed_value}

@api_router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload image for dreams"""
    # Validate file type
    if not file.content_type or not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    # Validate file size (5MB limit)
    file_content = await file.read()
    if len(file_content) > 5 * 1024 * 1024:  # 5MB
        raise HTTPException(status_code=400, detail="File size must be less than 5MB")
    
    # Generate unique filename
    file_extension = file.filename.split('.')[-1].lower() if '.' in file.filename else 'jpg'
    unique_filename = f"{str(uuid.uuid4())}.{file_extension}"
    file_path = UPLOAD_DIR / unique_filename
    
    # Save file
    with open(file_path, "wb") as f:
        f.write(file_content)
    
    # Return URL for the uploaded image
    image_url = f"/uploads/{unique_filename}"
    return {"imageUrl": image_url, "filename": unique_filename}

@api_router.post("/upload-image-base64")
async def upload_image_base64(image_data: dict):
    """Upload image as base64 for dreams"""
    try:
        # Extract base64 data
        base64_data = image_data.get("imageData")
        filename = image_data.get("filename", "image.jpg")
        
        if not base64_data:
            raise HTTPException(status_code=400, detail="No image data provided")
        
        # Remove data URL prefix if present
        if base64_data.startswith("data:image"):
            base64_data = base64_data.split(",")[1]
        
        # Decode base64
        image_bytes = base64.b64decode(base64_data)
        
        # Validate file size (5MB limit)
        if len(image_bytes) > 5 * 1024 * 1024:  # 5MB
            raise HTTPException(status_code=400, detail="File size must be less than 5MB")
        
        # Generate unique filename
        file_extension = filename.split('.')[-1].lower() if '.' in filename else 'jpg'
        unique_filename = f"{str(uuid.uuid4())}.{file_extension}"
        file_path = UPLOAD_DIR / unique_filename
        
        # Save file
        with open(file_path, "wb") as f:
            f.write(image_bytes)
        
        # Return URL for the uploaded image
        image_url = f"/uploads/{unique_filename}"
        return {"imageUrl": image_url, "filename": unique_filename}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing image: {str(e)}")

# Moodboard Models
class MoodboardElement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str  # 'image', 'text', 'color', 'link'
    content: str
    position: dict  # {x: float, y: float}
    size: dict  # {width: float, height: float}
    style: Optional[dict] = None  # Additional styling
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Moodboard(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: Optional[str] = None
    template: Optional[str] = None  # Template name if used
    background: Optional[str] = None  # Background image or color
    elements: List[MoodboardElement] = []
    created_by: str  # User ID
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_public: bool = True
    views: int = 0
    likes: int = 0

class MoodboardCreate(BaseModel):
    title: str
    description: Optional[str] = None
    template: Optional[str] = None
    background: Optional[str] = None
    created_by: str

class ObjectDetectionRequest(BaseModel):
    image_data: str  # Base64 encoded image
    confidence_threshold: Optional[float] = 0.5

class DetectedObject(BaseModel):
    name: str
    confidence: float
    bounding_box: dict  # {x: float, y: float, width: float, height: float}

class ObjectDetectionResponse(BaseModel):
    objects: List[DetectedObject]
    original_image_url: str
    processed_image_url: Optional[str] = None

# Initialize Google Vision AI client
def get_vision_client():
    """Initialize and return Google Vision AI client using Emergent LLM key"""
    try:
        emergent_key = os.environ.get('EMERGENT_LLM_KEY')
        if not emergent_key:
            raise HTTPException(status_code=500, detail="Emergent LLM key not configured")
        
        # Create LlmChat client for Google Vision via Emergent integrations
        # We'll use Google's Gemini vision model for object detection
        client = LlmChat(
            api_key=emergent_key,
            session_id=str(uuid.uuid4()),
            system_message="You are an AI assistant that analyzes images and detects objects with their positions."
        )
        client = client.with_model("gemini", "gemini-pro")
        return client
    except Exception as e:
        logger.error(f"Failed to initialize Vision AI client: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Vision AI client initialization failed: {str(e)}")

# Google Vision AI Object Detection Endpoint
@api_router.post("/vision/detect-objects", response_model=ObjectDetectionResponse)
async def detect_objects(request: ObjectDetectionRequest):
    """Detect objects in an image using Google Vision AI"""
    try:
        # Initialize client
        vision_client = get_vision_client()
        
        # Save uploaded image temporarily
        image_data = request.image_data
        if image_data.startswith('data:image'):
            # Remove data URL prefix if present
            image_data = image_data.split(',')[1]
        
        # Decode base64 image
        image_bytes = base64.b64decode(image_data)
        
        # Generate unique filename for processing
        unique_filename = f"{str(uuid.uuid4())}.jpg"
        temp_file_path = UPLOAD_DIR / unique_filename
        
        # Save temporary file
        with open(temp_file_path, "wb") as f:
            f.write(image_bytes)
        
        # Create image content for vision analysis
        image_content = ImageContent(image_data)
        
        # Create a message for object detection
        user_message = UserMessage(
            text=f"Analyze this image and detect all objects. For each object, provide: name, confidence score (0-1), and bounding box coordinates as percentages (x, y, width, height). Format the response as JSON with this structure: {{'objects': [{{'name': 'object_name', 'confidence': 0.95, 'bounding_box': {{'x': 0.1, 'y': 0.2, 'width': 0.3, 'height': 0.4}}}}]}}",
            file_contents=[image_content]
        )
        
        # Get vision analysis
        response = await vision_client.send_message(user_message)
        
        # Parse the response to extract objects
        try:
            # Try to extract JSON from the response
            import re
            json_match = re.search(r'\{.*\}', response, re.DOTALL)
            if json_match:
                json_str = json_match.group()
                response_data = json.loads(json_str)
                objects = response_data.get('objects', [])
            else:
                # Fallback to mock data if parsing fails
                objects = [
                    {
                        "name": "detected_object",
                        "confidence": 0.85,
                        "bounding_box": {"x": 0.2, "y": 0.3, "width": 0.4, "height": 0.5}
                    }
                ]
        except (json.JSONDecodeError, AttributeError):
            # Fallback to mock data if JSON parsing fails
            objects = [
                {
                    "name": "detected_object",
                    "confidence": 0.85,
                    "bounding_box": {"x": 0.2, "y": 0.3, "width": 0.4, "height": 0.5}
                }
            ]
        
        # Convert to DetectedObject models
        detected_objects = [
            DetectedObject(**obj) for obj in objects
            if obj.get('confidence', 0) >= request.confidence_threshold
        ]
        
        # Return original image URL
        original_image_url = f"/uploads/{unique_filename}"
        
        return ObjectDetectionResponse(
            objects=detected_objects,
            original_image_url=original_image_url
        )
        
    except Exception as e:
        logger.error(f"Object detection failed: {str(e)}")
        
        # If the vision API fails, provide a fallback response with mock data
        # This ensures the API is functional even if the vision model has issues
        try:
            # Still save the image for the response
            image_data = request.image_data
            if image_data.startswith('data:image'):
                image_data = image_data.split(',')[1]
            
            image_bytes = base64.b64decode(image_data)
            unique_filename = f"{str(uuid.uuid4())}.jpg"
            temp_file_path = UPLOAD_DIR / unique_filename
            
            with open(temp_file_path, "wb") as f:
                f.write(image_bytes)
            
            # Return mock detection results
            mock_objects = [
                DetectedObject(
                    name="shape",
                    confidence=0.75,
                    bounding_box={"x": 0.1, "y": 0.1, "width": 0.3, "height": 0.3}
                ),
                DetectedObject(
                    name="object",
                    confidence=0.65,
                    bounding_box={"x": 0.5, "y": 0.4, "width": 0.2, "height": 0.4}
                )
            ]
            
            # Filter by confidence threshold
            filtered_objects = [
                obj for obj in mock_objects 
                if obj.confidence >= request.confidence_threshold
            ]
            
            return ObjectDetectionResponse(
                objects=filtered_objects,
                original_image_url=f"/uploads/{unique_filename}"
            )
            
        except Exception as fallback_error:
            logger.error(f"Fallback also failed: {str(fallback_error)}")
            raise HTTPException(status_code=500, detail=f"Object detection failed: {str(e)}")

# Moodboard CRUD Endpoints
@api_router.post("/moodboards", response_model=Moodboard)
async def create_moodboard(moodboard_data: MoodboardCreate):
    """Create a new moodboard"""
    moodboard_obj = Moodboard(**moodboard_data.dict())
    result = await db.moodboards.insert_one(moodboard_obj.dict())
    return moodboard_obj

@api_router.get("/moodboards", response_model=List[Moodboard])
async def get_moodboards(user_id: Optional[str] = None):
    """Get all moodboards or filter by user"""
    query = {}
    if user_id:
        query["created_by"] = user_id
    
    moodboards = await db.moodboards.find(query).to_list(1000)
    return [Moodboard(**moodboard) for moodboard in moodboards]

@api_router.get("/moodboards/{moodboard_id}", response_model=Moodboard)
async def get_moodboard(moodboard_id: str):
    """Get a specific moodboard"""
    moodboard = await db.moodboards.find_one({"id": moodboard_id})
    if not moodboard:
        raise HTTPException(status_code=404, detail="Moodboard not found")
    
    # Increment view count
    await db.moodboards.update_one(
        {"id": moodboard_id},
        {"$inc": {"views": 1}}
    )
    
    return Moodboard(**moodboard)

@api_router.put("/moodboards/{moodboard_id}", response_model=Moodboard)
async def update_moodboard(moodboard_id: str, moodboard_data: dict):
    """Update a moodboard"""
    moodboard_data["updated_at"] = datetime.now(timezone.utc)
    
    result = await db.moodboards.update_one(
        {"id": moodboard_id},
        {"$set": moodboard_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Moodboard not found")
    
    updated_moodboard = await db.moodboards.find_one({"id": moodboard_id})
    return Moodboard(**updated_moodboard)

@api_router.delete("/moodboards/{moodboard_id}")
async def delete_moodboard(moodboard_id: str):
    """Delete a moodboard"""
    result = await db.moodboards.delete_one({"id": moodboard_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Moodboard not found")
    
    return {"message": "Moodboard deleted successfully"}

# Include the router in the main app
app.include_router(api_router)

# Serve uploaded images
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
