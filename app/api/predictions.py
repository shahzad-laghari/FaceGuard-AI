from fastapi import APIRouter, Depends, HTTPException
from app.models.student import Student
from app.utils.auth import get_current_user
from app.models.user import User
from app.services.prediction_service import PredictionService

router = APIRouter(prefix="/api/predictions", tags=["Predictions"])


@router.get("/attendance/{student_id}/{class_id}")
async def get_attendance_prediction(
    student_id: str,
    class_id: str,
    future_days: int = 30,
    current_user: User = Depends(get_current_user)
):
    """Get attendance prediction for a student"""
    # Check if student exists
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check access: student can only view their own predictions
    if current_user.role.value == "student":
        if student.user_id != str(current_user.id):
            raise HTTPException(status_code=403, detail="Not authorized")
    
    prediction = await PredictionService.predict_attendance_trend(
        student_id, class_id, future_days
    )
    
    return prediction
