from beanie import Document
from pydantic import Field
from datetime import datetime, time
from typing import Optional


class Class(Document):
    name: str
    code: str = Field(unique=True)
    description: Optional[str] = None
    teacher_id: str
    schedule_day: Optional[str] = None
    schedule_time: Optional[time] = None
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

    class Settings:
        name = "classes"
        indexes = ["code", "teacher_id"]


class ClassEnrollment(Document):
    student_id: str
    class_id: str
    enrolled_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "class_enrollments"
        indexes = ["student_id", "class_id"]
