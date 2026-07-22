from datetime import datetime, date
from typing import List, Optional
from app.models.attendance import Attendance
from app.models.class_model import Class, ClassEnrollment
from app.models.student import Student
from app.config import settings
from app.schemas.attendance import AttendanceStats


class AttendanceService:
    @staticmethod
    async def record_attendance(
        student_id: str,
        class_id: str,
        attendance_date: datetime,
        is_present: bool = True,
        confidence_score: Optional[float] = None,
        method: str = "face_recognition"
    ) -> Attendance:
        """Record attendance for a student"""
        attendance = Attendance(
            student_id=student_id,
            class_id=class_id,
            attendance_date=attendance_date,
            is_present=is_present,
            confidence_score=confidence_score,
            method=method
        )
        await attendance.insert()
        return attendance
    
    @staticmethod
    async def get_attendance_stats(
        student_id: str,
        class_id: str
    ) -> AttendanceStats:
        """Get attendance statistics for a student in a class"""
        # Get all unique attendance dates for this class to get total classes
        all_class_attendances = await Attendance.find(
            Attendance.class_id == class_id
        ).to_list()
        
        # Get unique dates (total classes held)
        unique_dates = set()
        for att in all_class_attendances:
            date_only = att.attendance_date.date() if hasattr(att.attendance_date, 'date') else att.attendance_date
            unique_dates.add(str(date_only))
        total_classes = len(unique_dates) if unique_dates else 1  # At least 1 to avoid division by zero
        
        # Get student's attendance
        student_attendances = await Attendance.find(
            Attendance.student_id == student_id,
            Attendance.class_id == class_id
        ).to_list()
        
        present_count = sum(1 for att in student_attendances if att.is_present)
        absent_count = total_classes - present_count  # Calculate absent based on total classes
        
        # Calculate percentage
        if total_classes > 0:
            attendance_percentage = (present_count / total_classes) * 100
        else:
            attendance_percentage = 0.0
        
        is_below_threshold = attendance_percentage < settings.MIN_ATTENDANCE_PERCENTAGE
        
        return AttendanceStats(
            student_id=int(student_id) if student_id.isdigit() else 0,
            class_id=int(class_id) if class_id.isdigit() else 0,
            total_classes=total_classes,
            present_count=present_count,
            absent_count=absent_count,
            attendance_percentage=attendance_percentage,
            is_below_threshold=is_below_threshold
        )
    
    @staticmethod
    async def get_all_students_attendance_stats(
        class_id: str
    ) -> List[AttendanceStats]:
        """Get attendance statistics for all students in a class"""
        # Get all enrolled students
        enrollments = await ClassEnrollment.find(
            ClassEnrollment.class_id == class_id
        ).to_list()
        
        stats_list = []
        for enrollment in enrollments:
            stats = await AttendanceService.get_attendance_stats(
                enrollment.student_id, class_id
            )
            stats_list.append(stats)
        
        return stats_list
    
    @staticmethod
    async def get_student_attendance_history(
        student_id: str,
        class_id: Optional[str] = None,
        start_date: Optional[date] = None,
        end_date: Optional[date] = None
    ) -> List[Attendance]:
        """Get attendance history for a student"""
        all_attendances = await Attendance.find_all().to_list()
        attendances = [a for a in all_attendances if a.student_id == student_id]
        
        if class_id:
            attendances = [a for a in attendances if a.class_id == class_id]
        
        if start_date:
            start_datetime = datetime.combine(start_date, datetime.min.time())
            attendances = [a for a in attendances if a.attendance_date >= start_datetime]
        
        if end_date:
            end_datetime = datetime.combine(end_date, datetime.max.time())
            attendances = [a for a in attendances if a.attendance_date <= end_datetime]
        
        attendances.sort(key=lambda x: x.attendance_date, reverse=True)
        return attendances
