from pydantic import BaseModel
from datetime import datetime, time
from typing import Optional
from app.schemas.teacher import TeacherResponse


class ClassCreate(BaseModel):
    name: str
    code: str
    description: Optional[str] = None
    teacher_id: str  # Can be teacher ID string or MongoDB ID
    schedule_day: Optional[str] = None
    schedule_time: Optional[time] = None


class ClassResponse(BaseModel):
    id: str
    name: str
    code: str
    description: Optional[str]
    teacher_id: str
    schedule_day: Optional[str]
    schedule_time: Optional[time]
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

