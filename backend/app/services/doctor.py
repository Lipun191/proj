from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.department import Department
from app.models.doctor import Doctor
from app.schemas.doctor import DoctorCreate, DoctorUpdate


class DoctorService:

    @staticmethod
    def create_doctor(
        db: Session,
        doctor: DoctorCreate,
    ):
        # Check if email already exists
        existing_email = (
            db.query(Doctor)
            .filter(Doctor.email == doctor.email)
            .first()
        )

        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Doctor with this email already exists",
            )

        # Check if phone already exists
        existing_phone = (
            db.query(Doctor)
            .filter(Doctor.phone == doctor.phone)
            .first()
        )

        if existing_phone:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Doctor with this phone number already exists",
            )

        # Check if department exists
        department = (
            db.query(Department)
            .filter(Department.id == doctor.department_id)
            .first()
        )

        if not department:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Department not found",
            )

        new_doctor = Doctor(
            name=doctor.name,
            specialization=doctor.specialization,
            experience=doctor.experience,
            email=doctor.email,
            phone=doctor.phone,
            department_id=doctor.department_id,
        )

        db.add(new_doctor)
        db.commit()
        db.refresh(new_doctor)

        return new_doctor

    @staticmethod
    def get_all_doctors(db: Session):
        return (
            db.query(Doctor)
            .order_by(Doctor.name)
            .all()
        )

    @staticmethod
    def get_doctor(
        db: Session,
        doctor_id: UUID,
    ):
        doctor = (
            db.query(Doctor)
            .filter(Doctor.id == doctor_id)
            .first()
        )

        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        return doctor

    @staticmethod
    def update_doctor(
        db: Session,
        doctor_id: UUID,
        doctor_data: DoctorUpdate,
    ):
        doctor = (
            db.query(Doctor)
            .filter(Doctor.id == doctor_id)
            .first()
        )

        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        if doctor_data.name is not None:
            doctor.name = doctor_data.name

        if doctor_data.specialization is not None:
            doctor.specialization = doctor_data.specialization

        if doctor_data.experience is not None:
            doctor.experience = doctor_data.experience

        if doctor_data.email is not None:
            existing_email = (
                db.query(Doctor)
                .filter(
                    Doctor.email == doctor_data.email,
                    Doctor.id != doctor_id,
                )
                .first()
            )

            if existing_email:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already exists",
                )

            doctor.email = doctor_data.email

        if doctor_data.phone is not None:
            existing_phone = (
                db.query(Doctor)
                .filter(
                    Doctor.phone == doctor_data.phone,
                    Doctor.id != doctor_id,
                )
                .first()
            )

            if existing_phone:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Phone number already exists",
                )

            doctor.phone = doctor_data.phone

        if doctor_data.department_id is not None:
            department = (
                db.query(Department)
                .filter(
                    Department.id == doctor_data.department_id
                )
                .first()
            )

            if not department:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Department not found",
                )

            doctor.department_id = doctor_data.department_id

        db.commit()
        db.refresh(doctor)

        return doctor

    @staticmethod
    def delete_doctor(
        db: Session,
        doctor_id: UUID,
    ):
        doctor = (
            db.query(Doctor)
            .filter(Doctor.id == doctor_id)
            .first()
        )

        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        db.delete(doctor)
        db.commit()

        return {
            "message": "Doctor deleted successfully"
        }