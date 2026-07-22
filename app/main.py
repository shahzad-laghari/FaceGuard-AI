from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, Response
from contextlib import asynccontextmanager
import os
from app.config import settings
from app.database import connect_to_mongo, close_mongo_connection
from app.api import auth, students, teachers, face_recognition, attendance, classes, alerts, reports, predictions
from app.utils.init_admin import init_admin_user


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_to_mongo()
    # Auto-create admin user
    await init_admin_user()
    yield
    # Shutdown
    await close_mongo_connection()


app = FastAPI(
    title=settings.APP_NAME,
    description="Smart Face Recognition Attendance System with Automatic Low-Attendance Alerts",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware - Allow ALL origins (everyone can access)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all URLs/origins - EVERYONE CAN ACCESS
    allow_credentials=False,  # Must be False when using ["*"]
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
    expose_headers=["*"],  # Expose all headers
)

# Additional CORS middleware to ensure headers are always present (even on errors)
@app.middleware("http")
async def add_cors_headers(request: Request, call_next):
    try:
        response = await call_next(request)
    except Exception as e:
        # Even on exceptions, add CORS headers
        from fastapi.responses import JSONResponse
        response = JSONResponse(
            status_code=500,
            content={"detail": str(e)},
            headers={
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS, PATCH, HEAD",
                "Access-Control-Allow-Headers": "*",
            }
        )
        return response
    
    # Add CORS headers to all responses
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS, PATCH, HEAD"
    response.headers["Access-Control-Allow-Headers"] = "*"
    response.headers["Access-Control-Expose-Headers"] = "*"
    response.headers["Access-Control-Max-Age"] = "3600"
    return response

# Handle OPTIONS requests for CORS preflight
@app.options("/{full_path:path}")
async def options_handler(request: Request, full_path: str):
    return Response(
        status_code=200,
        headers={
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS, PATCH, HEAD",
            "Access-Control-Allow-Headers": "*",
            "Access-Control-Max-Age": "3600"
        }
    )

# Include routers
app.include_router(auth.router)
app.include_router(students.router)
app.include_router(teachers.router)
app.include_router(face_recognition.router)
app.include_router(attendance.router)
app.include_router(classes.router)
app.include_router(alerts.router)
app.include_router(reports.router)
app.include_router(predictions.router)

# Serve static files
app.mount("/static", StaticFiles(directory="frontend/static"), name="static")

# Serve frontend at root
@app.get("/", response_class=FileResponse)
async def serve_frontend():
    if os.path.exists("frontend/index.html"):
        return FileResponse("frontend/index.html")
    return {
        "message": "FaceGuard AI API",
        "docs": "/docs",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
