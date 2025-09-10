from fastapi import FastAPI, APIRouter, HTTPException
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


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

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
    return {"message": "Hello World"}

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

# Include the router in the main app
app.include_router(api_router)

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
