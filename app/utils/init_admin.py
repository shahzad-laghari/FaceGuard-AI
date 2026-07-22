"""
Auto-create admin user on startup
"""
from app.models.user import User, UserRole
from app.utils.auth import get_password_hash
import logging

logger = logging.getLogger(__name__)


async def init_admin_user():
    """Initialize admin user if it doesn't exist"""
    try:
        # Check if admin exists - use find_all to avoid query issues
        all_users = await User.find_all().to_list()
        admin = next((u for u in all_users if u.username == "admin"), None)
        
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
            logger.info("✅ Admin user created successfully!")
            logger.info("   Username: admin")
            logger.info("   Password: admin123")
            logger.info("   ⚠️  WARNING: Please change the password after first login!")
            print("\n" + "="*60)
            print("✅ ADMIN USER AUTO-CREATED!")
            print("="*60)
            print("   Username: admin")
            print("   Password: admin123")
            print("   ⚠️  WARNING: Please change the password after first login!")
            print("="*60 + "\n")
        else:
            logger.info("Admin user already exists")
            print("✅ Admin user already exists\n")
            
    except Exception as e:
        logger.error(f"Error creating admin user: {e}")
        import traceback
        logger.error(traceback.format_exc())
        print(f"⚠️  Warning: Could not create admin user: {e}")
        print("   You can create it manually using: python scripts/init_db.py\n")

