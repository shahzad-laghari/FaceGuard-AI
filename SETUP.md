# FaceGuard AI - Setup Guide

## Quick Start

### Option 1: Using Docker (Recommended)

1. **Clone and navigate to project**
```bash
cd Shahzad
```

2. **Start all services**
```bash
docker-compose up -d
```

3. **Initialize database with admin user**
```bash
docker-compose exec backend python scripts/init_db.py
```

4. **Access the application**
- Frontend: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Admin Login: 
  - Username: `admin`
  - Password: `admin123`

### Option 2: Manual Setup

1. **Install dependencies**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2. **Set up PostgreSQL**
- Install PostgreSQL
- Create database: `CREATE DATABASE faceguard_db;`
- Update `.env` with your database credentials

3. **Set up Redis**
```bash
# On Windows, download Redis from: https://github.com/microsoftarchive/redis/releases
# Or use Docker: docker run -d -p 6379:6379 redis:7-alpine
```

4. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your settings
```

5. **Initialize database**
```bash
# Create tables
python -m alembic upgrade head

# Create admin user
python scripts/init_db.py
```

6. **Start services**

Terminal 1 - FastAPI:
```bash
uvicorn app.main:app --reload
```

Terminal 2 - Celery Worker:
```bash
celery -A app.celery_app worker --loglevel=info
```

Terminal 3 - Celery Beat (for scheduled tasks):
```bash
celery -A app.celery_app beat --loglevel=info
```

## Configuration

### Email Setup (for alerts)
1. For Gmail, enable "App Passwords"
2. Update `.env`:
   - `SMTP_USER=your-email@gmail.com`
   - `SMTP_PASSWORD=your-app-password`

### SMS Setup (optional)
1. Sign up at https://www.twilio.com
2. Get Account SID and Auth Token
3. Update `.env`:
   - `TWILIO_ACCOUNT_SID=your-sid`
   - `TWILIO_AUTH_TOKEN=your-token`
   - `TWILIO_PHONE_NUMBER=+1234567890`

## Usage Workflow

1. **Admin Setup**
   - Login as admin
   - Add students (with face registration)
   - Create classes
   - Enroll students in classes

2. **Face Registration**
   - Students need to register their face
   - Upload clear face image
   - System extracts face features

3. **Attendance Session**
   - Teacher selects class
   - Starts attendance session
   - Students stand in front of camera
   - System recognizes and records attendance

4. **Automatic Alerts**
   - System checks daily (via Celery)
   - Sends alerts if attendance < 75%
   - Alerts via email/SMS

5. **Reports**
   - Generate PDF/Excel reports
   - View attendance statistics
   - Check predictions

## Troubleshooting

### Camera not working
- Check browser permissions
- Use HTTPS in production (required for camera access)

### Face recognition not accurate
- Ensure good lighting
- Multiple face images per student improve accuracy
- Adjust `FACE_MATCH_THRESHOLD` in `.env`

### Database connection errors
- Check PostgreSQL is running
- Verify DATABASE_URL in `.env`
- Ensure database exists

### Celery tasks not running
- Check Redis is running
- Verify REDIS_URL in `.env`
- Check Celery worker logs

## Production Deployment

1. **Security**
   - Change default admin password
   - Use strong SECRET_KEY
   - Enable HTTPS
   - Configure CORS properly

2. **Performance**
   - Use production ASGI server (Gunicorn + Uvicorn)
   - Configure database connection pooling
   - Use CDN for static files

3. **Monitoring**
   - Set up logging
   - Monitor Celery tasks
   - Database backups

## Support

For issues or questions, check the project documentation or create an issue.

