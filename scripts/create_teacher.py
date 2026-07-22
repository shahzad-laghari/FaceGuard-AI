"""
Create a teacher user
Usage: python scripts/create_teacher.py
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from app.database import SessionLocal
from app.models.user import User, UserRole
from app.models.teacher import Teacher
from app.utils.auth import get_password_hash

db = SessionLocal()

try:
    print("Creating teacher user...")
    email = input("Email: ") or "teacher@faceguard.ai"
    username = input("Username: ") or "teacher"
    password = input("Password: ") or "teacher123"
    full_name = input("Full Name: ") or "Teacher User"
    teacher_id = input("Teacher ID: ") or "T001"
    department = input("Department (optional): ") or None

    # Check if user exists
    if db.query(User).filter(User.username == username).first():
        print(f"User '{username}' already exists!")
        sys.exit(1)

    # Create user
    user = User(
        email=email,
        username=username,
        hashed_password=get_password_hash(password),
        full_name=full_name,
        role=UserRole.TEACHER,
        is_active=True
    )
    db.add(user)
    db.flush()

    # Create teacher
    teacher = Teacher(
        user_id=user.id,
        teacher_id=teacher_id,
        department=department
    )
    db.add(teacher)
    db.commit()

    print("✓ Teacher created successfully!")
    print(f"  Username: {username}")
    print(f"  Password: {password}")
    print(f"  Teacher ID: {teacher_id}")

except Exception as e:
    print(f"Error: {e}")
    db.rollback()
finally:
    db.close()

