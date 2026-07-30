from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.appointment import AppointmentStatus
from app.schemas.appointment import (
    AppointmentCreate,
    AppointmentUpdate,
)
from app.services.appointment import AppointmentService

router = APIRouter(
    prefix="/appointments",
    tags=["Appointments"],
)


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_appointment(
    appointment: AppointmentCreate,
    db: Session = Depends(get_db),
):
    return AppointmentService.create_appointment(db, appointment)


@router.get("/today", status_code=status.HTTP_200_OK)
def get_todays_appointments(
    db: Session = Depends(get_db),
):
    return AppointmentService.get_todays_appointments(db)


@router.get("/", status_code=status.HTTP_200_OK)
def get_all_appointments(
    db: Session = Depends(get_db),
):
    return AppointmentService.get_all_appointments(db)


@router.get("/{appointment_id}", status_code=status.HTTP_200_OK)
def get_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
):
    return AppointmentService.get_appointment(db, appointment_id)


@router.put("/{appointment_id}", status_code=status.HTTP_200_OK)
def update_appointment(
    appointment_id: int,
    appointment: AppointmentUpdate,
    db: Session = Depends(get_db),
):
    return AppointmentService.update_appointment(
        db,
        appointment_id,
        appointment,
    )


@router.patch("/{appointment_id}/status", status_code=status.HTTP_200_OK)
def update_appointment_status(
    appointment_id: int,
    status_value: AppointmentStatus,
    db: Session = Depends(get_db),
):
    return AppointmentService.update_appointment_status(
        db,
        appointment_id,
        status_value,
    )


@router.delete("/{appointment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
):
    AppointmentService.delete_appointment(db, appointment_id)
    return None