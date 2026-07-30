
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.patient import Patient
from app.models.doctor import Doctor
from app.schemas.patient import (
    PatientCreate,
    PatientUpdate,
    PatientResponse,
)

router = APIRouter(
    prefix="/patients",
    tags=["Patients"],
)


# Create Patient
@router.post(
    "/",
    response_model=PatientResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_patient(
    patient_data: PatientCreate,
    db: Session = Depends(get_db),
):

    doctor = db.query(Doctor).filter(
        Doctor.id == patient_data.doctor_id
    ).first()

    if doctor is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor not found",
        )

    new_patient = Patient(
        name=patient_data.name,
        age=patient_data.age,
        gender=patient_data.gender,
        phone=patient_data.phone,
        email=patient_data.email,
        address=patient_data.address,
        doctor_id=patient_data.doctor_id,
    )

    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)

    return new_patient


# Get All Patients
@router.get(
    "/",
    response_model=list[PatientResponse],
    status_code=status.HTTP_200_OK,
)
def get_patients(
    db: Session = Depends(get_db),
):
    return db.query(Patient).all()


# Get Patient By ID
@router.get(
    "/{patient_id}",
    response_model=PatientResponse,
    status_code=status.HTTP_200_OK,
)
def get_patient(
    patient_id: int,
    db: Session = Depends(get_db),
):

    patient = db.query(Patient).filter(
        Patient.id == patient_id
    ).first()

    if patient is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found",
        )

    return patient


# Update Patient
@router.put(
    "/{patient_id}",
    response_model=PatientResponse,
    status_code=status.HTTP_200_OK,
)
def update_patient(
    patient_id: int,
    patient_data: PatientUpdate,
    db: Session = Depends(get_db),
):

    patient = db.query(Patient).filter(
        Patient.id == patient_id
    ).first()

    if patient is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found",
        )

    if patient_data.doctor_id is not None:
        doctor = db.query(Doctor).filter(
            Doctor.id == patient_data.doctor_id
        ).first()

        if doctor is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        patient.doctor_id = patient_data.doctor_id

    if patient_data.name is not None:
        patient.name = patient_data.name

    if patient_data.age is not None:
        patient.age = patient_data.age

    if patient_data.gender is not None:
        patient.gender = patient_data.gender

    if patient_data.phone is not None:
        patient.phone = patient_data.phone

    if patient_data.email is not None:
        patient.email = patient_data.email

    if patient_data.address is not None:
        patient.address = patient_data.address

    db.commit()
    db.refresh(patient)

    return patient


# Delete Patient
@router.delete(
    "/{patient_id}",
    status_code=status.HTTP_200_OK,
)
def delete_patient(
    patient_id: int,
    db: Session = Depends(get_db),
):

    patient = db.query(Patient).filter(
        Patient.id == patient_id
    ).first()

    if patient is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient not found",
        )

    db.delete(patient)
    db.commit()

    return {
        "message": "Patient deleted successfully",
    }
    db.delete(patient)
    db.commit()


    return {
        "message": "Patient deleted successfully"
    }