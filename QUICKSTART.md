# FaceGuard AI - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install MongoDB

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Mac:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Install Dependencies

**Backend:**
```bash
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 3: Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit .env - minimum required:
# DATABASE_URL=mongodb://localhost:27017
# DATABASE_NAME=faceguard_db
# SECRET_KEY=your-secret-key-here
```

### Step 4: Initialize Database

```bash
python scripts/init_db.py
```

### Step 5: Start Services

**Terminal 1 - Backend:**
```bash
uvicorn app.main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Celery Worker (optional, for background tasks):**
```bash
celery -A app.celery_app worker --loglevel=info
```

**Terminal 4 - Celery Beat (optional, for scheduled tasks):**
```bash
celery -A app.celery_app beat --loglevel=info
```

### Step 6: Access the Application

1. Open browser: http://localhost:3000
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. **Change password immediately!**

## 📝 Basic Usage

### 1. Add a Student (Admin)
- Go to Admin Dashboard
- Click "Add Student"
- Fill in details
- Upload face image(s) for recognition

### 2. Create a Class (Admin)
- Click "Add Class"
- Enter class name and code
- Assign a teacher

### 3. Enroll Students (Admin)
- Select class
- Enroll students

### 4. Start Attendance Session (Teacher)
- Select class
- Click "Start Session"
- Allow camera access
- Students stand in front of camera
- System automatically records attendance

### 5. View Reports (Student/Teacher)
- Generate PDF/Excel reports
- View attendance statistics
- Check predictions

## 🔧 Using Docker

```bash
# Start all services
docker-compose up -d

# Initialize database
docker-compose exec backend python scripts/init_db.py

# Access:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:8000
# - API Docs: http://localhost:8000/docs
```

## 🐛 Troubleshooting

**MongoDB connection error?**
- Check MongoDB is running: `mongosh` or `mongo`
- Verify `DATABASE_URL` in `.env`

**Frontend not loading?**
- Check if backend is running on port 8000
- Check browser console for errors

**Camera not working?**
- Use HTTPS in production (required)
- Check browser permissions
- Try different browser

**Face recognition not working?**
- Ensure good lighting
- Multiple face images improve accuracy
- Check face is clearly visible

## 📚 Next Steps

- Read `README.md` for detailed documentation
- Check API docs at http://localhost:8000/docs
- Configure email/SMS for alerts in `.env`

---

**Happy Coding! 🎉**
