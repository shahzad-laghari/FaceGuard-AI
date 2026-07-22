from datetime import datetime, timedelta
from typing import Dict
from app.services.attendance_service import AttendanceService
from app.config import settings


class PredictionService:
    @staticmethod
    async def predict_attendance_trend(
        student_id: str,
        class_id: str,
        future_days: int = 30
    ) -> Dict:
        """Predict future attendance trend for a student"""
        # Get current attendance stats
        stats = await AttendanceService.get_attendance_stats(student_id, class_id)
        
        # Get historical attendance data
        end_date = datetime.now().date()
        start_date = end_date - timedelta(days=90)  # Last 90 days
        
        history = await AttendanceService.get_student_attendance_history(
            student_id, class_id, start_date, end_date
        )
        
        # Calculate average attendance rate
        if len(history) > 0:
            present_days = sum(1 for att in history if att.is_present)
            total_days = len(history)
            avg_rate = (present_days / total_days) * 100 if total_days > 0 else 0
        else:
            avg_rate = stats.attendance_percentage
        
        # Predict future attendance
        current_percentage = stats.attendance_percentage
        predicted_percentage = current_percentage
        
        # Simple prediction: assume same attendance rate
        # In production, use more sophisticated ML models
        if avg_rate > 0:
            # Estimate based on historical average
            predicted_percentage = avg_rate
        
        # Calculate classes needed to reach 75%
        classes_needed = 0
        if predicted_percentage < settings.MIN_ATTENDANCE_PERCENTAGE:
            # Calculate how many classes needed
            total = stats.total_classes
            present = stats.present_count
            target_percentage = settings.MIN_ATTENDANCE_PERCENTAGE
            
            # Formula: (present + x) / (total + x) >= target_percentage
            # Solving for x: x >= (target * total - present) / (1 - target)
            if target_percentage < 100:
                classes_needed = max(0, int((target_percentage * total / 100 - present) / (1 - target_percentage / 100)))
        
        # Risk assessment
        risk_level = "low"
        if predicted_percentage < settings.MIN_ATTENDANCE_PERCENTAGE:
            risk_level = "high"
        elif predicted_percentage < settings.MIN_ATTENDANCE_PERCENTAGE + 10:
            risk_level = "medium"
        
        return {
            "current_percentage": current_percentage,
            "predicted_percentage": predicted_percentage,
            "classes_needed": classes_needed,
            "risk_level": risk_level,
            "is_at_risk": predicted_percentage < settings.MIN_ATTENDANCE_PERCENTAGE,
            "historical_average": avg_rate
        }
