from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional
from app.schemas.user import UserResponse


class StudentCreate(BaseModel):
    email: str
    username: str
    password: str
    full_name: str
    student_id: Optional[str] = None  # Optional - will auto-generate if not provided
    phone_number: Optional[str] = None
    date_of_birth: Optional[date] = None
    address: Optional[str] = None
    
    class Config:
        extra = "ignore"  # Ignore extra fields like 'role' from frontend


class StudentResponse(BaseModel):
    id: str
    student_id: str
    user_id: str
    phone_number: Optional[str]
    date_of_birth: Optional[date]
    address: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True

