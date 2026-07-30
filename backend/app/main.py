from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import Base, SessionLocal, engine

# Import Models
from app.models.department import Department
from app.models.doctor import Doctor
from app.models.patient import Patient
from app.models.user import User

# Import Routers
from app.api.auth import router as auth_router
from app.api.user import router as user_router
from app.api.department import router as department_router
from app.api.doctor import router as doctor_router
from app.api.patient import router as patient_router
from app.api.appointment import router as appointment_router

app = FastAPI(title="Niyati Python Fullstack Template")

# ==========================
# CORS Configuration
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)

# Register Routers
app.include_router(auth_router)
app.include_router(user_router)
app.include_router(department_router)
print("Department router registered")
app.include_router(doctor_router)
app.include_router(patient_router)
app.include_router(appointment_router)

print("\n===== REGISTERED ROUTES =====")

for route in app.routes:
    methods = ",".join(getattr(route, "methods", []) or [])
    path = getattr(route, "path", None)
    if path:
        print(f"{methods:20} {path}")

print("=============================\n")


@app.get("/health")
def health():
    return {
        "ok": True,
        "service": "api",
        "stack": "python",
    }


@app.get("/api/version")
def version():
    return {
        "version": "starter-v1",
        "runtime": "python",
        "deploy_target": "render",
    }


@app.get("/api/ping")
def ping():
    return {
        "ok": True,
        "message": "pong",
    }


@app.get("/")
def root():
    return {
        "message": "PostgreSQL Connected Successfully",
    }


@app.get("/test-db-connection")
def test_db_connection():
    db = SessionLocal()

    try:
        db.execute(text("SELECT 1"))
        return {
            "status": "success",
            "message": "Database connected successfully",
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e),
        }

    finally:
        db.close()