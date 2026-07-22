# FaceGuard AI - Project Run Karne Ka Tarika

## 🚀 Project Kaise Run Karein

### 1. Backend Setup
```bash
# Dependencies install karein
pip install -r requirements.txt

# Backend start karein
uvicorn app.main:app --reload
```
**Port:** `http://localhost:8000`

### 2. Frontend Setup
```bash
# Frontend folder mein jayein
cd frontend

# Dependencies install karein
npm install

# Frontend start karein
npm run dev
```
**Port:** `http://localhost:3000`

---

## 🔑 .env File Mein Kya Chahiye

### Zaroori (Required)
```env
# Database - MongoDB connection
DATABASE_URL=mongodb://localhost:27017
DATABASE_NAME=faceguard_db

# JWT Secret Key (kisi bhi random string se change karein)
SECRET_KEY=your-secret-key-here-change-in-production
```

### Optional (Agar Email/SMS chahiye)
```env
# Email (Gmail ke liye)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# SMS (Twilio ke liye)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token-is_here
TWILIO_PHONE_NUMBER=+1234567890
```

### Default Values (Change ki zaroorat nahi)
```env
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
APP_NAME=FaceGuard AI
DEBUG=True
ALLOWED_ORIGINS=http://localhost:8000,http://localhost:3000
REDIS_URL=redis://localhost:6379/0
```

---

## 👤 Default Login

**Username:** `admin`  
**Password:** `admin123`

⚠️ **Pehli baar login ke baad password zaroor change karein!**

---

## ✅ Quick Start

1. MongoDB install karein aur run karein
2. `.env` file mein `DATABASE_URL` aur `SECRET_KEY` set karein
3. `pip install -r requirements.txt` run karein
4. `uvicorn app.main:app --reload` se backend start karein
5. `cd frontend && npm install && npm run dev` se frontend start karein
6. Browser mein `http://localhost:3000` open karein
7. Admin se login karein (auto-created hai!)

---

## 📝 Notes

- Admin user automatically create ho jata hai pehli baar app start karne par
- Agar MongoDB nahi hai, to Docker use karein: `docker-compose up -d`
- Email/SMS optional hai - sirf alerts ke liye chahiye

**Bas itna hi! Project ready hai! 🎉**

