from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.teacher import TeacherCreate, TeacherResponse
from app.models.user import User, UserRole
from app.models.teacher import Teacher
from app.utils.auth import get_current_admin_user, get_password_hash
from app.utils.auth import get_current_user
import traceback

router = APIRouter(prefix="/api/teachers", tags=["Teachers"])


@router.post("", response_model=TeacherResponse)
async def create_teacher(
    teacher_data: TeacherCreate,
    current_user: User = Depends(get_current_admin_user)
):
    """Create a new teacher (Admin only) - Simplified"""
    try:
        # Create user - simple and direct
        hashed_password = get_password_hash(teacher_data.password)
        user = User(
            email=teacher_data.email,
            username=teacher_data.username,
            hashed_password=hashed_password,
            full_name=teacher_data.full_name,
            role=UserRole.TEACHER
        )
        await user.insert()
        
        # Create teacher - simple and direct
        teacher = Teacher(
            user_id=str(user.id),
            teacher_id=teacher_data.teacher_id or f"TCH_{str(user.id)[:8]}",
            department=teacher_data.department or None,
            phone_number=teacher_data.phone_number or None
        )
        await teacher.insert()
        
        # Return properly formatted response
        return TeacherResponse(
            id=str(teacher.id),
            teacher_id=teacher.teacher_id,
            user_id=teacher.user_id,
            department=teacher.department,
            phone_number=teacher.phone_number,
            created_at=teacher.created_at
        )
    except Exception as e:
        print(f"Error in create_teacher: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error creating teacher: {str(e)}")


@router.get("", response_model=List[TeacherResponse])
async def get_teachers(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user)
):
    """Get all teachers"""
    try:
        teachers = await Teacher.find_all().skip(skip).limit(limit).to_list()
        # Convert Beanie documents to response format
        return [
            TeacherResponse(
                id=str(teacher.id),
                teacher_id=teacher.teacher_id,
                user_id=teacher.user_id,
                department=teacher.department,
                phone_number=teacher.phone_number,
                created_at=teacher.created_at
            )
            for teacher in teachers
        ]
    except Exception as e:
        print(f"Error in get_teachers: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error fetching teachers: {str(e)}")


@router.get("/{teacher_id}", response_model=TeacherResponse)
async def get_teacher(
    teacher_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get teacher by ID"""
    try:
        teacher = await Teacher.get(teacher_id)
        if not teacher:
            raise HTTPException(status_code=404, detail="Teacher not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Teacher not found")
    
    # Return properly formatted response
    return TeacherResponse(
        id=str(teacher.id),
        teacher_id=teacher.teacher_id,
        user_id=teacher.user_id,
        department=teacher.department,
        phone_number=teacher.phone_number,
        created_at=teacher.created_at
    )

