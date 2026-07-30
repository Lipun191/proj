print("========== DOCTOR API LOADED ==========")
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.doctor import Doctor
from app.schemas.doctor import DoctorCreate, DoctorResponse

print("Doctor router file loaded")

router = APIRouter(
    prefix="/doctors",
    tags=["Doctors"]
)


@router.get("/test")
def doctor_test():
    return {
        "status": "success",
        "message": "Doctor router loaded successfully"
    }


# Create doctor
@router.post("/", response_model=DoctorResponse)
def create_doctor(
    doctor: DoctorCreate,
    db: Session = Depends(get_db)
):

    new_doctor = Doctor(
        name=doctor.name,
        specialization=doctor.specialization,
        experience=doctor.experience,
        email=doctor.email,
        phone=doctor.phone
    )

    db.add(new_doctor)
    db.commit()
    db.refresh(new_doctor)

    return new_doctor



# Get all doctors
@router.get("/", response_model=list[DoctorResponse])
def get_all_doctors(
    db: Session = Depends(get_db)
):

    doctors = db.query(Doctor).all()

    return doctors



# Get doctor by id
@router.get("/{doctor_id}", response_model=DoctorResponse)
def get_doctor(
    doctor_id: int,
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.id == doctor_id
    ).first()


    if doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )


    return doctor



# Update doctor
@router.put("/{doctor_id}", response_model=DoctorResponse)
def update_doctor(
    doctor_id: int,
    doctor_data: DoctorCreate,
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.id == doctor_id
    ).first()


    if doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )


    doctor.name = doctor_data.name
    doctor.specialization = doctor_data.specialization
    doctor.experience = doctor_data.experience
    doctor.email = doctor_data.email
    doctor.phone = doctor_data.phone


    db.commit()
    db.refresh(doctor)


    return doctor



# Delete doctor
@router.delete("/{doctor_id}")
def delete_doctor(
    doctor_id: int,
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.id == doctor_id
    ).first()


    if doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )


    db.delete(doctor)
    db.commit()


    return {
        "message": "Doctor deleted successfully"
    }