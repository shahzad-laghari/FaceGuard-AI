from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.student import StudentResponse


class AlertResponse(BaseModel):
    id: str
    student_id: str
    alert_type: str
    message: str
    attendance_percentage: Optional[float]
    sent_via: Optional[str]
    is_sent: bool
    sent_at: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True

