from fastapi import APIRouter, Depends, HTTPException
from typing import List, Optional
from datetime import date
from app.schemas.attendance import AttendanceResponse, AttendanceStats
from app.models.attendance import Attendance
from app.models.student import Student
from app.models.class_model import Class
from app.utils.auth import get_current_user
from app.models.user import User
from app.services.attendance_service import AttendanceService

router = APIRouter(prefix="/api/attendance", tags=["Attendance"])


@router.get("/stats/{student_id}/{class_id}", response_model=AttendanceStats)
async def get_attendance_stats(
    student_id: str,
    class_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get attendance statistics for a student"""
    # Check if student exists
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check access: student can only view their own stats, admin/teacher can view any
    if current_user.role.value == "student":
        if student.user_id != str(current_user.id):
            raise HTTPException(status_code=403, detail="Not authorized")
    
    stats = await AttendanceService.get_attendance_stats(student_id, class_id)
    return stats


@router.get("/history/{student_id}", response_model=List[AttendanceResponse])
async def get_attendance_history(
    student_id: str,
    class_id: Optional[str] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    current_user: User = Depends(get_current_user)
):
    """Get attendance history for a student"""
    # Check if student exists
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check access
    if current_user.role.value == "student":
        if student.user_id != str(current_user.id):
            raise HTTPException(status_code=403, detail="Not authorized")
    
    history = await AttendanceService.get_student_attendance_history(
        student_id, class_id, start_date, end_date
    )
    return history


@router.get("/class/{class_id}/stats", response_model=List[AttendanceStats])
async def get_class_attendance_stats(
    class_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get attendance statistics for all students in a class"""
    # Check if class exists
    try:
        class_ = await Class.get(class_id)
        if not class_:
            raise HTTPException(status_code=404, detail="Class not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Class not found")
    
    # Only teachers and admins can view class stats
    if current_user.role.value == "student":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    stats = await AttendanceService.get_all_students_attendance_stats(class_id)
    return stats
