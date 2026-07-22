"""
Initialize database with admin user
Run this script after setting up the database
"""
import asyncio
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from app.database import connect_to_mongo, close_mongo_connection
from app.models.user import User, UserRole
from app.utils.auth import get_password_hash


async def init_db():
    # Connect to database
    await connect_to_mongo()
    
    try:
        # Check if admin exists
        admin = await User.find_one(User.username == "admin")
        
        if not admin:
            # Create admin user
            admin = User(
                email="admin@faceguard.ai",
                username="admin",
                hashed_password=get_password_hash("admin123"),
                full_name="System Administrator",
                role=UserRole.ADMIN,
                is_active=True
            )
            await admin.insert()
            print("Admin user created successfully!")
            print("  Username: admin")
            print("  Password: admin123")
            print("  WARNING: Please change the password after first login!")
        else:
            print("Admin user already exists")
            
    except Exception as e:
        print(f"Error creating admin user: {e}")
    finally:
        await close_mongo_connection()


if __name__ == "__main__":
    asyncio.run(init_db())
