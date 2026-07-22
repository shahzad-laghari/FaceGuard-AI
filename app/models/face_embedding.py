from beanie import Document
from pydantic import Field
from datetime import datetime
from typing import List


class FaceEmbedding(Document):
    student_id: str
    embedding: List[float]  # Face embedding vector
    image_path: str  # Path to the face image
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "face_embeddings"
        indexes = ["student_id"]
