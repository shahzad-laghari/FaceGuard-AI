"""
Test login functionality
"""
import asyncio
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from app.database import connect_to_mongo, close_mongo_connection
from app.models.user import User
from app.utils.auth import verify_password, get_password_hash


async def test_login():
    await connect_to_mongo()
    
    try:
        # Find admin user
        admin = await User.find_one(User.username == "admin")
        
        if not admin:
            print("Admin user not found! Creating one...")
            admin = User(
                email="admin@faceguard.ai",
                username="admin",
                hashed_password=get_password_hash("admin123"),
                full_name="System Administrator",
                role="admin",
                is_active=True
            )
            await admin.insert()
            print("Admin user created!")
        else:
            print(f"Admin user found:")
            print(f"  Username: {admin.username}")
            print(f"  Email: {admin.email}")
            print(f"  Is Active: {admin.is_active}")
            print(f"  Password hash: {admin.hashed_password[:50]}...")
            
            # Test password verification
            test_password = "admin123"
            is_valid = verify_password(test_password, admin.hashed_password)
            print(f"\nPassword verification test:")
            print(f"  Testing password: {test_password}")
            print(f"  Result: {'CORRECT' if is_valid else 'INCORRECT'}")
            
            if not is_valid:
                print("\nPassword hash mismatch! Resetting password...")
                admin.hashed_password = get_password_hash("admin123")
                await admin.save()
                print("Password reset complete!")
                
                # Test again
                is_valid = verify_password("admin123", admin.hashed_password)
                print(f"  New verification: {'CORRECT' if is_valid else 'INCORRECT'}")
            
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        await close_mongo_connection()


if __name__ == "__main__":
    asyncio.run(test_login())

