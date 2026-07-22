from beanie import Document
from pydantic import Field
from datetime import datetime, date
from typing import Optional
from app.models.user import User


class Student(Document):
    user_id: str = Field(unique=True)
    student_id: str = Field(unique=True)
    phone_number: Optional[str] = None
    date_of_birth: Optional[date] = None
    address: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

    class Settings:
        name = "students"
        indexes = ["student_id", "user_id"]
