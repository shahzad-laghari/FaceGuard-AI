# FaceGuard AI - Complete Usage Guide

## 🎯 Quick Start

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

### Default Login
- **Username**: `admin`
- **Password**: `admin123`
- ⚠️ **Change password after first login!**

---

## 👨‍💼 Admin Dashboard - Complete Guide

### Features Available:
1. ✅ **Add Students** - Create student accounts
2. ✅ **Add Teachers** - Create teacher accounts
3. ✅ **Create Classes** - Set up courses
4. ✅ **Enroll Students** - Assign students to classes
5. ✅ **Check Low Attendance** - Manually trigger alert checks
6. ✅ **View Statistics** - See all students and classes

### Step-by-Step Workflow:

#### 1. Add a Teacher
1. Click **"Add Teacher"** button
2. Fill in:
   - Full Name
   - Email
   - Username
   - Password
   - Teacher ID (unique identifier)
   - Department (optional)
   - Phone Number (optional)
3. Click **"Add"**

#### 2. Add a Student
1. Click **"Add Student"** button
2. Fill in:
   - Full Name
   - Email
   - Username
   - Password
   - Student ID (unique identifier)
   - Phone Number (optional)
   - Address (optional)
3. Click **"Add"**

#### 3. Create a Class
1. Click **"Add Class"** button
2. Fill in:
   - Class Name (e.g., "Software Engineering")
   - Class Code (e.g., "CS301")
   - Description (optional)
   - Teacher ID (use the Teacher ID from step 1)
3. Click **"Add"**

#### 4. Enroll Student in Class
1. Click **"Enroll Student"** button
2. Select a class from dropdown
3. Select a student from dropdown
4. Click **"Enroll"**

#### 5. Check Low Attendance
- Click **"Check Low Attendance"** to manually trigger alerts
- System will check all students and send alerts if attendance < 75%

---

## 👨‍🏫 Teacher Dashboard - Complete Guide

### Features Available:
1. ✅ **Start Attendance Session** - Begin face recognition attendance
2. ✅ **View Class Statistics** - See attendance for all students
3. ✅ **Real-time Recognition** - See live face recognition results

### Step-by-Step Workflow:

#### 1. Start Attendance Session
1. Select a class from the dropdown
2. Click **"Start Session"**
3. Allow camera access when prompted
4. Students stand in front of camera
5. System automatically recognizes and records attendance
6. Real-time status messages appear:
   - ✅ Green: Attendance recorded successfully
   - ⚠️ Yellow: Face not recognized or other issue
7. Click **"Stop Session"** when done

#### 2. View Class Statistics
1. Select a class
2. Click **"View Class Stats"**
3. See table with:
   - Student ID
   - Total Classes
   - Present Count
   - Absent Count
   - Attendance Percentage
   - Status (✓ Good or ⚠ Below 75%)

---

## 👨‍🎓 Student Dashboard - Complete Guide

### Features Available:
1. ✅ **Register Face** - Upload face for recognition
2. ✅ **View Attendance** - Check attendance statistics
3. ✅ **Download Reports** - Get PDF/Excel reports
4. ✅ **View Alerts** - See low attendance notifications

### Step-by-Step Workflow:

#### 1. Register Your Face
1. Click **"Register Face"** button
2. Click **"Capture Face"**
3. Allow camera access
4. Position your face clearly in front of camera
5. Wait for image to appear
6. Click **"Register Face"** to save
7. You can retake if needed

**Important**: 
- Register face in good lighting
- Face should be clearly visible
- Multiple registrations improve accuracy

#### 2. View Attendance
1. Select a class from dropdown
2. View statistics:
   - **Total Classes**: Total number of classes
   - **Present**: Number of times present
   - **Absent**: Number of times absent
   - **Attendance %**: Current percentage
   - **Status**: Color-coded (Green = Good, Red = Below 75%)

#### 3. Download Reports
1. Select a class
2. Click **"Download PDF Report"** or **"Download Excel Report"**
3. Report downloads automatically

#### 4. View Alerts
- Alerts appear automatically if attendance < 75%
- Shows attendance percentage
- Includes timestamp

---

## 🔄 Complete Workflow Example

### Setup Phase (Admin):
1. Admin logs in
2. Admin adds Teacher: "Dr. Smith" (Teacher ID: T001)
3. Admin adds Student: "John Doe" (Student ID: S001)
4. Admin creates Class: "Software Engineering" (Code: CS301) with Teacher T001
5. Admin enrolls Student S001 in Class CS301

### Face Registration (Student):
1. Student logs in
2. Student clicks "Register Face"
3. Student captures face image
4. Face registered successfully

### Attendance Session (Teacher):
1. Teacher logs in
2. Teacher selects Class CS301
3. Teacher clicks "Start Session"
4. Student John stands in front of camera
5. System recognizes face → Attendance recorded ✅
6. Teacher clicks "Stop Session"

### View Results (Student):
1. Student selects Class CS301
2. Sees attendance: 1/1 = 100%
3. Can download report

---

## 📊 Features Summary

### Admin Can:
- ✅ Manage all users (students, teachers)
- ✅ Create and manage classes
- ✅ Enroll students in classes
- ✅ Trigger attendance checks
- ✅ View all data

### Teacher Can:
- ✅ Start/stop attendance sessions
- ✅ View real-time recognition
- ✅ View class statistics
- ✅ See which students are below 75%

### Student Can:
- ✅ Register face for recognition
- ✅ View own attendance
- ✅ Download reports (PDF/Excel)
- ✅ Receive alerts when attendance < 75%

---

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, mobile
- **Color-Coded Status**: 
  - Green = Good attendance
  - Red/Yellow = Warning/Below threshold
- **Real-time Updates**: Live status during attendance sessions
- **Easy Navigation**: Clear buttons and forms
- **Modal Dialogs**: Clean popup forms for actions

---

## 🔧 Tips for Best Results

### Face Registration:
- Use good lighting
- Face camera directly
- Remove glasses if possible
- Register multiple times for better accuracy

### Attendance Sessions:
- Ensure good lighting in classroom
- Students should face camera directly
- Wait 2-3 seconds for recognition
- Check recognition status messages

### Reports:
- Generate reports after attendance sessions
- PDF for printing
- Excel for data analysis

---

## 📱 Browser Compatibility

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari

**Note**: Camera access requires HTTPS in production or localhost for development.

---

## 🆘 Troubleshooting

**Face not recognized?**
- Check if face is registered
- Ensure good lighting
- Face camera directly
- Try registering face again

**Camera not working?**
- Check browser permissions
- Use Chrome browser
- Ensure camera is not used by another app

**Attendance not showing?**
- Check if student is enrolled in class
- Verify attendance session was active
- Check if face was recognized

---

**Enjoy using FaceGuard AI! 🎉**

