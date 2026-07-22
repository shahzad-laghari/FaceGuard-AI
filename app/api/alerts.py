from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.alert import AlertResponse
from app.models.alert import Alert
from app.models.student import Student
from app.utils.auth import get_current_user
from app.models.user import User
from app.services.alert_service import AlertService

router = APIRouter(prefix="/api/alerts", tags=["Alerts"])


@router.get("/student/{student_id}", response_model=List[AlertResponse])
async def get_student_alerts(
    student_id: str,
    limit: int = 10,
    current_user: User = Depends(get_current_user)
):
    """Get alerts for a student"""
    # Check if student exists
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check access: student can only view their own alerts
    if current_user.role.value == "student":
        if student.user_id != str(current_user.id):
            raise HTTPException(status_code=403, detail="Not authorized")
    
    alerts = await AlertService.get_student_alerts(student_id, limit)
    return alerts


@router.post("/check-low-attendance")
async def check_low_attendance(
    current_user: User = Depends(get_current_user)
):
    """Manually trigger low attendance check (Admin/Teacher only)"""
    if current_user.role.value == "student":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    alerts_sent = await AlertService.check_and_send_low_attendance_alerts()
    return {
        "message": f"Checked attendance and sent {len(alerts_sent)} alerts",
        "alerts_count": len(alerts_sent)
    }
