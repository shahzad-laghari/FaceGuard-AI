from beanie import Document
from pydantic import Field
from datetime import datetime
from typing import Optional


class Attendance(Document):
    student_id: str
    class_id: str
    attendance_date: datetime
    is_present: bool = True
    confidence_score: Optional[float] = None
    method: str = "face_recognition"
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "attendances"
        indexes = ["student_id", "class_id", "attendance_date"]
