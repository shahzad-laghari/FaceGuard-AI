from app.schemas.user import UserCreate, UserResponse, UserLogin, Token
from app.schemas.student import StudentCreate, StudentResponse
from app.schemas.teacher import TeacherCreate, TeacherResponse
from app.schemas.class_schema import ClassCreate, ClassResponse
from app.schemas.attendance import AttendanceCreate, AttendanceResponse, AttendanceStats
from app.schemas.face import FaceRegister, FaceRecognitionResponse
from app.schemas.alert import AlertResponse

__all__ = [
    "UserCreate",
    "UserResponse",
    "UserLogin",
    "Token",
    "StudentCreate",
    "StudentResponse",
    "TeacherCreate",
    "TeacherResponse",
    "ClassCreate",
    "ClassResponse",
    "AttendanceCreate",
    "AttendanceResponse",
    "AttendanceStats",
    "FaceRegister",
    "FaceRecognitionResponse",
    "AlertResponse",
]

