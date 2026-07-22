// API Configuration
const API_BASE_URL = 'http://localhost:8000';
let currentUser = null;
let accessToken = null;
let videoStream = null;
let recognitionInterval = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    document.getElementById('loginBtn').addEventListener('click', showLoginModal);
    document.getElementById('closeLoginModal').addEventListener('click', hideLoginModal);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
}

// Authentication
async function checkAuth() {
    const token = localStorage.getItem('access_token');
    if (token) {
        accessToken = token;
        await loadUserInfo();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            const data = await response.json();
            accessToken = data.access_token;
            localStorage.setItem('access_token', accessToken);
            hideLoginModal();
            await loadUserInfo();
        } else {
            alert('Login failed. Please check your credentials.');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }
}

async function loadUserInfo() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        if (response.ok) {
            currentUser = await response.json();
            showDashboard();
        } else {
            localStorage.removeItem('access_token');
            accessToken = null;
        }
    } catch (error) {
        console.error('Error loading user info:', error);
    }
}

function handleLogout() {
    localStorage.removeItem('access_token');
    accessToken = null;
    currentUser = null;
    stopAttendanceSession();
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('welcomeScreen').classList.remove('hidden');
    document.getElementById('loginBtn').classList.remove('hidden');
    document.getElementById('logoutBtn').classList.add('hidden');
}

function showLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('loginModal').classList.add('flex');
}

function hideLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('loginModal').classList.remove('flex');
}

// Dashboard
async function showDashboard() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    document.getElementById('loginBtn').classList.add('hidden');
    document.getElementById('logoutBtn').classList.remove('hidden');

    if (currentUser.role === 'admin') {
        document.getElementById('adminPanel').classList.remove('hidden');
        await loadAdminDashboard();
    } else if (currentUser.role === 'teacher') {
        document.getElementById('teacherPanel').classList.remove('hidden');
        await loadTeacherDashboard();
    } else if (currentUser.role === 'student') {
        document.getElementById('studentPanel').classList.remove('hidden');
        await loadStudentDashboard();
    }
}

// Admin Functions
async function loadAdminDashboard() {
    try {
        const [studentsRes, classesRes] = await Promise.all([
            fetch(`${API_BASE_URL}/api/students`, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            }),
            fetch(`${API_BASE_URL}/api/classes`, {
                headers: { 'Authorization': `Bearer ${accessToken}` }
            })
        ]);

        if (studentsRes.ok) {
            const students = await studentsRes.json();
            document.getElementById('studentCount').textContent = students.length;
        }

        if (classesRes.ok) {
            const classes = await classesRes.json();
            document.getElementById('classCount').textContent = classes.length;
        }
    } catch (error) {
        console.error('Error loading admin dashboard:', error);
    }
}

function showAddStudent() {
    const name = prompt('Student Full Name:');
    const email = prompt('Email:');
    const username = prompt('Username:');
    const password = prompt('Password:');
    const studentId = prompt('Student ID:');

    if (name && email && username && password && studentId) {
        fetch(`${API_BASE_URL}/api/students`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                username,
                password,
                full_name: name,
                student_id: studentId,
                role: 'student'
            })
        }).then(res => {
            if (res.ok) {
                alert('Student added successfully!');
                loadAdminDashboard();
            } else {
                alert('Failed to add student');
            }
        });
    }
}

function showAddClass() {
    const name = prompt('Class Name:');
    const code = prompt('Class Code:');
    const teacherId = prompt('Teacher ID:');

    if (name && code && teacherId) {
        fetch(`${API_BASE_URL}/api/classes`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                code,
                teacher_id: parseInt(teacherId)
            })
        }).then(res => {
            if (res.ok) {
                alert('Class added successfully!');
                loadAdminDashboard();
            } else {
                alert('Failed to add class');
            }
        });
    }
}

async function checkLowAttendance() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/alerts/check-low-attendance`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        if (response.ok) {
            const data = await response.json();
            alert(`Checked attendance. ${data.alerts_count} alerts sent.`);
        }
    } catch (error) {
        console.error('Error checking low attendance:', error);
    }
}

// Teacher Functions
async function loadTeacherDashboard() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/classes`, {
            headers: { 'Authorization': `Bearer ${accessToken}` }
        });

        if (response.ok) {
            const classes = await response.json();
            const select = document.getElementById('classSelect');
            select.innerHTML = '<option value="">Select a class</option>';
            classes.forEach(cls => {
                const option = document.createElement('option');
                option.value = cls.id;
                option.textContent = `${cls.name} (${cls.code})`;
                select.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading teacher dashboard:', error);
    }
}

async function startAttendanceSession() {
    const classId = document.getElementById('classSelect').value;
    if (!classId) {
        alert('Please select a class');
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoStream = stream;
        const video = document.getElementById('video');
        video.srcObject = stream;
        video.classList.remove('hidden');
        document.getElementById('stopBtn').classList.remove('hidden');

        recognitionInterval = setInterval(() => {
            captureAndRecognize(classId);
        }, 3000); // Every 3 seconds
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Could not access camera. Please check permissions.');
    }
}

function stopAttendanceSession() {
    if (recognitionInterval) {
        clearInterval(recognitionInterval);
        recognitionInterval = null;
    }

    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }

    document.getElementById('video').classList.add('hidden');
    document.getElementById('stopBtn').classList.add('hidden');
    document.getElementById('recognitionStatus').innerHTML = '';
}

async function captureAndRecognize(classId) {
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    const imageBase64 = canvas.toDataURL('image/jpeg');

    try {
        const response = await fetch(`${API_BASE_URL}/api/face/recognize`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                image_base64: imageBase64,
                class_id: parseInt(classId)
            })
        });

        const result = await response.json();
        const statusDiv = document.getElementById('recognitionStatus');
        
        if (result.student_id) {
            statusDiv.innerHTML = `<div class="p-4 bg-green-100 text-green-800 rounded">${result.message}</div>`;
        } else {
            statusDiv.innerHTML = `<div class="p-4 bg-yellow-100 text-yellow-800 rounded">${result.message}</div>`;
        }
    } catch (error) {
        console.error('Recognition error:', error);
    }
}

// Student Functions
async function loadStudentDashboard() {
    // Load student's classes and attendance
    // This would require getting student ID from user object
    // For now, showing placeholder
    document.getElementById('attendanceStats').innerHTML = '<p>Loading attendance data...</p>';
}

