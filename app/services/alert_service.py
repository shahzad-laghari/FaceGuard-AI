from datetime import datetime, timedelta
from typing import List
from app.models.alert import Alert
from app.models.student import Student
from app.models.class_model import Class, ClassEnrollment
from app.models.user import User
from app.services.attendance_service import AttendanceService
from app.config import settings
from app.services.notification_service import NotificationService


class AlertService:
    @staticmethod
    async def check_and_send_low_attendance_alerts():
        """Check all students and send alerts if attendance < 75%"""
        # Get all active classes
        all_classes = await Class.find_all().to_list()
        classes = [c for c in all_classes if c.is_active]
        
        alerts_sent = []
        
        for class_ in classes:
            # Get all enrolled students
            all_enrollments = await ClassEnrollment.find_all().to_list()
            enrollments = [e for e in all_enrollments if e.class_id == str(class_.id)]
            
            for enrollment in enrollments:
                student_id = enrollment.student_id
                
                # Get attendance stats
                stats = await AttendanceService.get_attendance_stats(
                    student_id, str(class_.id)
                )
                
                # Check if below threshold
                if stats.is_below_threshold:
                    # Check if alert already sent recently (avoid spam)
                    all_alerts = await Alert.find_all().to_list()
                    recent_alerts = [
                        a for a in all_alerts
                        if a.student_id == student_id
                        and a.class_id == str(class_.id)
                        and a.alert_type == "low_attendance"
                        and a.is_sent == True
                    ]
                    recent_alerts.sort(key=lambda x: x.created_at, reverse=True)
                    recent_alert = recent_alerts[0] if recent_alerts else None
                    
                    # Send alert if not sent in last 24 hours
                    should_send = True
                    if recent_alert and recent_alert.sent_at:
                        time_diff = datetime.utcnow() - recent_alert.sent_at
                        if time_diff.total_seconds() < 86400:  # 24 hours
                            should_send = False
                    
                    if should_send:
                        alert = await AlertService.create_low_attendance_alert(
                            student_id, str(class_.id), stats.attendance_percentage
                        )
                        
                        # Send notifications
                        student = await Student.get(student_id)
                        if student:
                            user = await User.get(student.user_id)
                            if user:
                                message = (
                                    f"Your attendance in {class_.name} is below {settings.MIN_ATTENDANCE_PERCENTAGE}%. "
                                    f"Current attendance: {stats.attendance_percentage:.1f}%. "
                                    "Please attend classes to avoid exam restrictions."
                                )
                                
                                # Send email
                                if user.email:
                                    NotificationService.send_email(
                                        user.email,
                                        "Low Attendance Alert",
                                        message
                                    )
                                    alert.sent_via = "email"
                                
                                # Send SMS if phone number available
                                if student.phone_number:
                                    try:
                                        NotificationService.send_sms(
                                            student.phone_number,
                                            message
                                        )
                                        if alert.sent_via:
                                            alert.sent_via += ", sms"
                                        else:
                                            alert.sent_via = "sms"
                                    except Exception as e:
                                        print(f"Failed to send SMS: {e}")
                                
                                alert.is_sent = True
                                alert.sent_at = datetime.utcnow()
                                await alert.save()
                                
                                alerts_sent.append(alert)
        
        return alerts_sent
    
    @staticmethod
    async def create_low_attendance_alert(
        student_id: str,
        class_id: str,
        attendance_percentage: float
    ) -> Alert:
        """Create a low attendance alert"""
        class_ = await Class.get(class_id)
        message = (
            f"Your attendance in {class_.name if class_ else 'the class'} is below "
            f"{settings.MIN_ATTENDANCE_PERCENTAGE}%. Current: {attendance_percentage:.1f}%"
        )
        
        alert = Alert(
            student_id=student_id,
            class_id=class_id,
            alert_type="low_attendance",
            message=message,
            attendance_percentage=attendance_percentage
        )
        await alert.insert()
        return alert
    
    @staticmethod
    async def get_student_alerts(
        student_id: str,
        limit: int = 10
    ) -> List[Alert]:
        """Get alerts for a student"""
        alerts = await Alert.find(
            Alert.student_id == student_id
        ).sort(-Alert.created_at).limit(limit).to_list()
        return alerts
