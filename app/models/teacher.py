from beanie import Document
from pydantic import Field
from datetime import datetime
from typing import Optional


class Teacher(Document):
    user_id: str = Field(unique=True)
    teacher_id: str = Field(unique=True)
    department: Optional[str] = None
    phone_number: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

    class Settings:
        name = "teachers"
        indexes = ["teacher_id", "user_id"]
