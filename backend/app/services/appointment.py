
from datetime import date
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.appointment import Appointment, AppointmentStatus
from app.models.patient import Patient
from app.models.doctor import Doctor
from app.schemas.appointment import AppointmentCreate, AppointmentUpdate


class AppointmentService:

    @staticmethod
    def create_appointment(
        db: Session,
        appointment: AppointmentCreate,
    ):
        # Check if patient exists
        patient = (
            db.query(Patient)
            .filter(Patient.id == appointment.patient_id)
            .first()
        )

        if not patient:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Patient not found",
            )

        # Check if doctor exists
        doctor = (
            db.query(Doctor)
            .filter(Doctor.id == appointment.doctor_id)
            .first()
        )

        if not doctor:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Doctor not found",
            )

        new_appointment = Appointment(
            patient_id=appointment.patient_id,
            doctor_id=appointment.doctor_id,
            appointment_date=appointment.appointment_date,
            appointment_time=appointment.appointment_time,
            reason=appointment.reason,
            status=AppointmentStatus.SCHEDULED,
        )

        db.add(new_appointment)
        db.commit()
        db.refresh(new_appointment)

        return new_appointment

    @staticmethod
    def get_all_appointments(db: Session):
        return db.query(Appointment).all()

    @staticmethod
    def get_appointment(
        db: Session,
        appointment_id: int,
    ):
        appointment = (
            db.query(Appointment)
            .filter(Appointment.id == appointment_id)
            .first()
        )

        if not appointment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Appointment not found",
            )

        return appointment

    @staticmethod
    def get_todays_appointments(db: Session):
        today = date.today()

        return (
            db.query(Appointment)
            .filter(Appointment.appointment_date == today)
            .all()
        )

    @staticmethod
    def update_appointment(
        db: Session,
        appointment_id: int,
        appointment_data: AppointmentUpdate,
    ):
        appointment = (
            db.query(Appointment)
            .filter(Appointment.id == appointment_id)
            .first()
        )

        if not appointment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Appointment not found",
            )

        if appointment_data.patient_id is not None:
            patient = (
                db.query(Patient)
                .filter(Patient.id == appointment_data.patient_id)
                .first()
            )

            if not patient:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Patient not found",
                )

            appointment.patient_id = appointment_data.patient_id

        if appointment_data.doctor_id is not None:
            doctor = (
                db.query(Doctor)
                .filter(Doctor.id == appointment_data.doctor_id)
                .first()
            )

            if not doctor:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Doctor not found",
                )

            appointment.doctor_id = appointment_data.doctor_id

        if appointment_data.appointment_date is not None:
            appointment.appointment_date = appointment_data.appointment_date

        if appointment_data.appointment_time is not None:
            appointment.appointment_time = appointment_data.appointment_time

        if appointment_data.reason is not None:
            appointment.reason = appointment_data.reason

        if appointment_data.status is not None:
            appointment.status = appointment_data.status

        db.commit()
        db.refresh(appointment)

        return appointment

    @staticmethod
    def update_appointment_status(
        db: Session,
        appointment_id: int,
        status_value: AppointmentStatus,
    ):
        appointment = (
            db.query(Appointment)
            .filter(Appointment.id == appointment_id)
            .first()
        )

        if not appointment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Appointment not found",
            )

        appointment.status = status_value

        db.commit()
        db.refresh(appointment)

        return appointment

    @staticmethod
    def delete_appointment(
        db: Session,
        appointment_id: int,
    ):
        appointment = (
            db.query(Appointment)
            .filter(Appointment.id == appointment_id)
            .first()
        )

        if not appointment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Appointment not found",
            )

        db.delete(appointment)
        db.commit()

        return {
            "message": "Appointment deleted successfully"
        }