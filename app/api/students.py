from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.student import StudentCreate, StudentResponse
from app.models.user import User, UserRole
from app.models.student import Student
from app.utils.auth import get_current_admin_user, get_password_hash
from app.utils.auth import get_current_user
import traceback

router = APIRouter(prefix="/api/students", tags=["Students"])


@router.post("", response_model=StudentResponse)
async def create_student(
    student_data: StudentCreate,
    current_user: User = Depends(get_current_admin_user)
):
    """Create a new student (Admin only) - Simplified"""
    try:
        # Create user - simple and direct
        hashed_password = get_password_hash(student_data.password)
        user = User(
            email=student_data.email,
            username=student_data.username,
            hashed_password=hashed_password,
            full_name=student_data.full_name,
            role=UserRole.STUDENT
        )
        await user.insert()
        
        # Create student - simple and direct
        student = Student(
            user_id=str(user.id),
            student_id=student_data.student_id or f"STU_{str(user.id)[:8]}",
            phone_number=student_data.phone_number or None,
            date_of_birth=student_data.date_of_birth or None,
            address=student_data.address or None
        )
        await student.insert()
        
        # Return properly formatted response
        return StudentResponse(
            id=str(student.id),
            student_id=student.student_id,
            user_id=student.user_id,
            phone_number=student.phone_number,
            date_of_birth=student.date_of_birth,
            address=student.address,
            created_at=student.created_at
        )
    except Exception as e:
        print(f"Error in create_student: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error creating student: {str(e)}")


@router.get("", response_model=List[StudentResponse])
async def get_students(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user)
):
    """Get all students"""
    try:
        students = await Student.find_all().skip(skip).limit(limit).to_list()
        # Convert Beanie documents to response format
        return [
            StudentResponse(
                id=str(student.id),
                student_id=student.student_id,
                user_id=student.user_id,
                phone_number=student.phone_number,
                date_of_birth=student.date_of_birth,
                address=student.address,
                created_at=student.created_at
            )
            for student in students
        ]
    except Exception as e:
        print(f"Error in get_students: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error fetching students: {str(e)}")


@router.get("/{student_id}", response_model=StudentResponse)
async def get_student(
    student_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get student by ID"""
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Return properly formatted response
    return StudentResponse(
        id=str(student.id),
        student_id=student.student_id,
        user_id=student.user_id,
        phone_number=student.phone_number,
        date_of_birth=student.date_of_birth,
        address=student.address,
        created_at=student.created_at
    )
