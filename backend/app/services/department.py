from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.department import Department
from app.schemas.department import (
    DepartmentCreate,
    DepartmentUpdate,
)


class DepartmentService:

    @staticmethod
    def create_department(
        db: Session,
        department: DepartmentCreate,
    ):
        # Check if department already exists
        existing_department = (
            db.query(Department)
            .filter(Department.name == department.name)
            .first()
        )

        if existing_department:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Department already exists",
            )

        new_department = Department(
            name=department.name,
            description=department.description,
        )

        db.add(new_department)
        db.commit()
        db.refresh(new_department)

        return new_department

    @staticmethod
    def get_all_departments(db: Session):
        return (
            db.query(Department)
            .order_by(Department.name)
            .all()
        )

    @staticmethod
    def get_department(
        db: Session,
        department_id: UUID,
    ):
        department = (
            db.query(Department)
            .filter(Department.id == department_id)
            .first()
        )

        if not department:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Department not found",
            )

        return department

    @staticmethod
    def update_department(
        db: Session,
        department_id: UUID,
        department_data: DepartmentUpdate,
    ):
        department = (
            db.query(Department)
            .filter(Department.id == department_id)
            .first()
        )

        if not department:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Department not found",
            )

        # Check duplicate name
        if department_data.name is not None:
            existing_department = (
                db.query(Department)
                .filter(
                    Department.name == department_data.name,
                    Department.id != department_id,
                )
                .first()
            )

            if existing_department:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Department name already exists",
                )

            department.name = department_data.name

        if department_data.description is not None:
            department.description = department_data.description

        db.commit()
        db.refresh(department)

        return department

    @staticmethod
    def delete_department(
        db: Session,
        department_id: UUID,
    ):
        department = (
            db.query(Department)
            .filter(Department.id == department_id)
            .first()
        )

        if not department:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Department not found",
            )

        db.delete(department)
        db.commit()

        return {
            "message": "Department deleted successfully"
        }