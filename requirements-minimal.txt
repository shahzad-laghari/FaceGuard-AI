# 🛡️ FaceGuard AI — Smart Face Recognition Attendance System

**FaceGuard AI** is an intelligent, automated, and anti-spoofing attendance management platform built with **FastAPI**, **MongoDB**, **OpenCV/Deep Learning**, and **React.js**. Designed for educational institutions, it replaces traditional manual roll calls with real-time biometric face recognition, automated liveness detection, and proactive compliance alerts (75% minimum threshold rule).

---

## ✨ Key Features

- **🧠 Neural Face Recognition**: High-accuracy real-time facial identification using deep learning embeddings.
- **🛡️ Multi-Layer Anti-Spoofing**: Liveness detection (eye-blink verification, texture analysis) to eliminate proxy attendance using photos, video playback, or phone screens.
- **🚨 Automated 75% Attendance Alerts**: Automatic notification engine (Email & Twilio SMS) triggering alerts when a student's attendance drops below the required 75% rule.
- **📊 Role-Based Dashboards**:
  - **Admin**: Student enrollment, class management, teacher mapping, and system health overview.
  - **Teacher**: One-click live attendance sessions, real-time recognition feed, and class logs.
  - **Student**: Attendance percentage tracking, low-attendance warnings, and PDF/Excel report downloads.
- **📈 Analytics & Trend Prediction**: Predictive insights into student attendance trends using historical data.
- **✨ Animated Glassmorphism UI**: Modern frontend styled with Tailwind CSS, Framer Motion animations, and Lucide icons.

---

## 🛠️ Tech Stack

### **Backend & AI Engine**
- **Python 3.10+** & **FastAPI** (Asynchronous REST API framework)
- **OpenCV**, **MediaPipe**, **Pillow** (Computer vision & face detection)
- **MongoDB** (Motor / PyMongo / Beanie ODM)
- **Celery** & **Redis** (Asynchronous background jobs & alert schedulers)
- **Twilio API** & **SMTP** (SMS and Email automated dispatch)
- **ReportLab** & **OpenPyXL** (Automated PDF/Excel report generation)

### **Frontend**
- **React.js** / **Node.js**
- **Tailwind CSS** (Custom responsive styling)
- **Framer Motion** (Smooth interactive animations)

### **DevOps & Deployment**
- **Docker** & **Docker Compose**
- **Uvicorn** (ASGI Web Server)

---

## 📁 System Architecture



---

## ⚙️ Getting Started & Installation

### Prerequisites
- Python 3.10+
- Node.js (v18+)
- MongoDB & Redis Server

### 1. Backend Setup
```bash
# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env

