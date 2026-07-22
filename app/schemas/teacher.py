from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.user import UserResponse


class TeacherCreate(BaseModel):
    email: str
    username: str
    password: str
    full_name: str
    teacher_id: Optional[str] = None  # Optional - will auto-generate if not provided
    department: Optional[str] = None
    phone_number: Optional[str] = None
    
    class Config:
        extra = "ignore"  # Ignore extra fields like 'role' from frontend


class TeacherResponse(BaseModel):
    id: str
    teacher_id: str
    user_id: str
    department: Optional[str]
    phone_number: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

