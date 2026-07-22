from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.class_schema import ClassCreate, ClassResponse
from app.models.class_model import Class, ClassEnrollment
from app.models.teacher import Teacher
from app.models.student import Student
from app.utils.auth import get_current_user, get_current_admin_user
from app.models.user import User
import traceback

router = APIRouter(prefix="/api/classes", tags=["Classes"])


@router.post("", response_model=ClassResponse)
async def create_class(
    class_data: ClassCreate,
    current_user: User = Depends(get_current_admin_user)
):
    """Create a new class (Admin only)"""
    try:
        # Check if class code exists
        existing = await Class.find_one(Class.code == class_data.code)
        if existing:
            raise HTTPException(status_code=400, detail="Class code already exists")
        
        # Check if teacher exists - teacher_id can be MongoDB ID or teacher_id field
        teacher = None
        # First try to find by MongoDB ID
        try:
            teacher = await Teacher.get(class_data.teacher_id)
        except:
            pass
        
        # If not found, try to find by teacher_id field
        if not teacher:
            all_teachers = await Teacher.find_all().to_list()
            teacher = next((t for t in all_teachers if t.teacher_id == class_data.teacher_id), None)
        
        if not teacher:
            raise HTTPException(status_code=404, detail="Teacher not found")
        
        class_ = Class(
            name=class_data.name,
            code=class_data.code,
            description=class_data.description,
            teacher_id=str(teacher.id),
            schedule_day=class_data.schedule_day,
            schedule_time=class_data.schedule_time
        )
        await class_.insert()
        
        # Return properly formatted response
        return ClassResponse(
            id=str(class_.id),
            name=class_.name,
            code=class_.code,
            description=class_.description,
            teacher_id=class_.teacher_id,
            schedule_day=class_.schedule_day,
            schedule_time=class_.schedule_time,
            is_active=class_.is_active,
            created_at=class_.created_at
        )
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in create_class: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error creating class: {str(e)}")


@router.get("", response_model=List[ClassResponse])
async def get_classes(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user)
):
    """Get all classes - Teachers see only their classes, Admin/Student see all"""
    try:
        # Filter classes based on user role
        if current_user.role.value == "teacher":
            # Find teacher by user_id
            teacher = await Teacher.find_one(Teacher.user_id == str(current_user.id))
            if teacher:
                # Get classes for this teacher
                classes = await Class.find(Class.teacher_id == str(teacher.id)).skip(skip).limit(limit).to_list()
            else:
                # If no Teacher record exists, try to auto-create one or return empty
                # This handles cases where teacher was created via /api/auth/register
                print(f"Warning: No Teacher record found for user {current_user.id}. Creating one...")
                try:
                    # Auto-create Teacher record with a generated teacher_id
                    teacher = Teacher(
                        user_id=str(current_user.id),
                        teacher_id=f"TCH_{str(current_user.id)[:8]}",
                        department=None,
                        phone_number=None
                    )
                    await teacher.insert()
                    print(f"Auto-created Teacher record for user {current_user.id}")
                    classes = []
                except Exception as e:
                    print(f"Error auto-creating Teacher record: {e}")
                    classes = []
        else:
            # Admin and students see all classes
            classes = await Class.find_all().skip(skip).limit(limit).to_list()
        
        # Convert Beanie documents to response format
        result = [
            ClassResponse(
                id=str(cls.id),
                name=cls.name,
                code=cls.code,
                description=cls.description,
                teacher_id=cls.teacher_id,
                schedule_day=cls.schedule_day,
                schedule_time=cls.schedule_time,
                is_active=cls.is_active,
                created_at=cls.created_at
            )
            for cls in classes
        ]
        print(f"Returning {len(result)} classes for user {current_user.username} (role: {current_user.role.value})")
        return result
    except Exception as e:
        print(f"Error in get_classes: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Error fetching classes: {str(e)}")


@router.post("/{class_id}/enroll/{student_id}")
async def enroll_student(
    class_id: str,
    student_id: str,
    current_user: User = Depends(get_current_admin_user)
):
    """Enroll a student in a class (Admin only)"""
    # Check if class exists
    try:
        class_ = await Class.get(class_id)
        if not class_:
            raise HTTPException(status_code=404, detail="Class not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Class not found")
    
    # Check if student exists
    try:
        student = await Student.get(student_id)
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="Student not found")
    
    # Check if already enrolled
    existing = await ClassEnrollment.find_one(
        ClassEnrollment.class_id == class_id,
        ClassEnrollment.student_id == student_id
    )
    
    if existing:
        raise HTTPException(status_code=400, detail="Student already enrolled")
    
    enrollment = ClassEnrollment(
        student_id=str(student.id),
        class_id=class_id
    )
    await enrollment.insert()
    
    return {"message": "Student enrolled successfully"}
