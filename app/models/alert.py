from beanie import Document
from pydantic import Field
from datetime import datetime
from typing import Optional


class Alert(Document):
    student_id: str
    class_id: Optional[str] = None
    alert_type: str  # low_attendance, proxy_detection
    message: str
    attendance_percentage: Optional[float] = None
    sent_via: Optional[str] = None  # email, sms, notification
    is_sent: bool = False
    sent_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "alerts"
        indexes = ["student_id", "class_id"]
