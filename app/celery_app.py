from celery import Celery
from app.config import settings

celery_app = Celery(
    "faceguard",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

celery_app.conf.update(
    task_serializer='json',
    accept_content=['json'],
    result_serializer='json',
    timezone='UTC',
    enable_utc=True,
)


@celery_app.task
def check_low_attendance_daily():
    """Daily task to check and send low attendance alerts"""
    from app.database import SessionLocal
    from app.services.alert_service import AlertService
    
    db = SessionLocal()
    try:
        alerts_sent = AlertService.check_and_send_low_attendance_alerts(db)
        return {"alerts_sent": len(alerts_sent)}
    finally:
        db.close()


# Schedule daily task at 9 AM
celery_app.conf.beat_schedule = {
    'check-low-attendance-daily': {
        'task': 'app.celery_app.check_low_attendance_daily',
        'schedule': 86400.0,  # Run daily (24 hours in seconds)
    },
}

