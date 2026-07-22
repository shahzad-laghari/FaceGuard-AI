from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.config import settings
from app.models.user import User
from app.models.student import Student
from app.models.teacher import Teacher
from app.models.class_model import Class, ClassEnrollment
from app.models.attendance import Attendance
from app.models.face_embedding import FaceEmbedding
from app.models.alert import Alert

# MongoDB client
client: AsyncIOMotorClient = None


async def get_database():
    """Get MongoDB database instance"""
    return client[settings.DATABASE_NAME]


async def connect_to_mongo():
    """Create database connection"""
    global client
    client = AsyncIOMotorClient(settings.DATABASE_URL)
    await init_beanie(
        database=client[settings.DATABASE_NAME],
        document_models=[
            User,
            Student,
            Teacher,
            Class,
            ClassEnrollment,
            Attendance,
            FaceEmbedding,
            Alert,
        ]
    )


async def close_mongo_connection():
    """Close database connection"""
    global client
    if client:
        client.close()
