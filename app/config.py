from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "faceguard_db"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # JWT
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Email
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM_EMAIL: str = "noreply@faceguard.ai"
    
    # SMS
    TWILIO_ACCOUNT_SID: str = ""
    TWILIO_AUTH_TOKEN: str = ""
    TWILIO_PHONE_NUMBER: str = ""
    
    # Application
    APP_NAME: str = "FaceGuard AI"
    DEBUG: bool = True
    ALLOWED_ORIGINS: str = "http://localhost:8000,http://localhost:3000"
    
    @property
    def allowed_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",")]
    
    # Face Recognition
    FACE_RECOGNITION_MODEL_PATH: str = "./models/face_recognition_model.onnx"
    FACE_EMBEDDING_SIZE: int = 512
    FACE_MATCH_THRESHOLD: float = 0.6
    
    # Attendance
    MIN_ATTENDANCE_PERCENTAGE: float = 75.0
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()

