from fastapi import APIRouter, Depends, HTTPException, status
from datetime import timedelta
from app.schemas.user import UserCreate, UserLogin, Token, UserResponse
from app.models.user import User, UserRole
from app.utils.auth import (
    verify_password,
    get_password_hash,
    create_access_token,
    get_current_user,
    get_current_admin_user
)
from app.config import settings

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/register", response_model=UserResponse)
async def register(user_data: UserCreate):
    """Register a new user - Simplified"""
    try:
        # Create user - simple and direct
        hashed_password = get_password_hash(user_data.password)
        user = User(
            email=user_data.email,
            username=user_data.username,
            hashed_password=hashed_password,
            full_name=user_data.full_name,
            role=user_data.role if hasattr(user_data, 'role') else UserRole.STUDENT
        )
        await user.insert()
        
        # Return properly formatted response
        return {
            "id": str(user.id),
            "email": user.email,
            "username": user.username,
            "full_name": user.full_name,
            "role": user.role.value if hasattr(user.role, 'value') else str(user.role),
            "is_active": user.is_active,
            "created_at": user.created_at
        }
    except Exception as e:
        print(f"Error in register: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error creating user: {str(e)}")


@router.post("/login", response_model=Token)
async def login(user_credentials: UserLogin):
    """Login and get access token"""
    # Find user by username
    all_users = await User.find_all().to_list()
    user = next((u for u in all_users if u.username == user_credentials.username), None)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_active:
        raise HTTPException(status_code=400, detail="User account is inactive")
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}


@router.get("/me")
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current user information"""
    try:
        # Convert User model to response dict
        role_value = str(current_user.role)
        if hasattr(current_user.role, 'value'):
            role_value = current_user.role.value
        
        return {
            "id": str(current_user.id),
            "email": str(current_user.email),
            "username": str(current_user.username),
            "full_name": str(current_user.full_name),
            "role": role_value,
            "is_active": bool(current_user.is_active),
            "created_at": current_user.created_at.isoformat() if hasattr(current_user.created_at, 'isoformat') else str(current_user.created_at)
        }
    except Exception as e:
        import traceback
        print(f"Error in /me endpoint: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Error getting user info: {str(e)}")
