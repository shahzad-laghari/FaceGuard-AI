from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.student import StudentResponse
from app.schemas.class_schema import ClassResponse


class AttendanceCreate(BaseModel):
    student_id: int
    class_id: int
    attendance_date: datetime
    is_present: bool = True
    confidence_score: Optional[float] = None
    method: str = "face_recognition"


class AttendanceResponse(BaseModel):
    id: str
    student_id: str
    class_id: str
    attendance_date: datetime
    is_present: bool
    confidence_score: Optional[float]
    method: str
    created_at: datetime

    class Config:
        from_attributes = True


class AttendanceStats(BaseModel):
    student_id: int  # Keep as int for compatibility
    class_id: int  # Keep as int for compatibility
    total_classes: int
    present_count: int
    absent_count: int
    attendance_percentage: float
    is_below_threshold: bool

