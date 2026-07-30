from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.doctor import Doctor
from app.models.patient import Patient
from app.schemas.patient import PatientCreate, PatientUpdate


class PatientService:

    @staticmethod
    def create_patient(
        db: Session,
        patient: PatientCreate,
    ):
        # Check if doctor exists
        doctor = (
            db.query(Doctor)
            .filter(Doctor.id == patient.doctor_id)
            .first()
        )

        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        new_patient = Patient(
            name=patient.name,
            age=patient.age,
            gender=patient.gender,
            phone=patient.phone,
            address=patient.address,
            doctor_id=patient.doctor_id,
        )

        db.add(new_patient)
        db.commit()
        db.refresh(new_patient)

        return new_patient

    @staticmethod
    def get_all_patients(db: Session):
        return (
            db.query(Patient)
            .order_by(Patient.name)
            .all()
        )

    @staticmethod
    def get_patient(
        db: Session,
        patient_id: UUID,
    ):
        patient = (
            db.query(Patient)
            .filter(Patient.id == patient_id)
            .first()
        )

        if not patient:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Patient not found",
            )

        return patient

    @staticmethod
    def update_patient(
        db: Session,
        patient_id: UUID,
        patient_data: PatientUpdate,
    ):
        patient = (
            db.query(Patient)
            .filter(Patient.id == patient_id)
            .first()
        )

        if not patient:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Patient not found",
            )

        if patient_data.name is not None:
            patient.name = patient_data.name

        if patient_data.age is not None:
            patient.age = patient_data.age

        if patient_data.gender is not None:
            patient.gender = patient_data.gender

        if patient_data.phone is not None:
            patient.phone = patient_data.phone

        if patient_data.address is not None:
            patient.address = patient_data.address

        if patient_data.doctor_id is not None:
            doctor = (
                db.query(Doctor)
                .filter(Doctor.id == patient_data.doctor_id)
                .first()
            )

            if not doctor:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Doctor not found",
                )

            patient.doctor_id = patient_data.doctor_id

        db.commit()
        db.refresh(patient)

        return patient

    @staticmethod
    def delete_patient(
        db: Session,
        patient_id: UUID,
    ):
        patient = (
            db.query(Patient)
            .filter(Patient.id == patient_id)
            .first()
        )

        if not patient:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Patient not found",
            )

        db.delete(patient)
        db.commit()

        return {
            "message": "Patient deleted successfully"
        }