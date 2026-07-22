from pydantic import BaseModel
from typing import Optional


class FaceRegister(BaseModel):
    student_id: str
    image_base64: str  # Base64 encoded image


class FaceRecognitionResponse(BaseModel):
    student_id: Optional[int] = None
    confidence_score: Optional[float] = None
    is_live: bool = False
    message: str

