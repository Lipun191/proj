from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.cores.security import get_password_hash
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate


class UserService:

    @staticmethod
    def create_user(
        db: Session,
        user: UserCreate,
    ):
        # Check email
        existing_email = (
            db.query(User)
            .filter(User.email == user.email)
            .first()
        )

        if existing_email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already exists",
            )

        # Check username
        existing_username = (
            db.query(User)
            .filter(User.username == user.username)
            .first()
        )

        if existing_username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already exists",
            )

        new_user = User(
            email=user.email,
            username=user.username,
            full_name=user.full_name,
            hashed_password=get_password_hash(user.password),
            is_active=user.is_active,
            is_superuser=user.is_superuser,
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return new_user

    @staticmethod
    def get_all_users(db: Session):
        return (
            db.query(User)
            .order_by(User.username)
            .all()
        )

    @staticmethod
    def get_user(
        db: Session,
        user_id: UUID,
    ):
        user = (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )

        return user

    @staticmethod
    def update_user(
        db: Session,
        user_id: UUID,
        user_data: UserUpdate,
    ):
        user = (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )

        if user_data.email is not None:
            existing_email = (
                db.query(User)
                .filter(
                    User.email == user_data.email,
                    User.id != user_id,
                )
                .first()
            )

            if existing_email:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already exists",
                )

            user.email = user_data.email

        if user_data.username is not None:
            existing_username = (
                db.query(User)
                .filter(
                    User.username == user_data.username,
                    User.id != user_id,
                )
                .first()
            )

            if existing_username:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Username already exists",
                )

            user.username = user_data.username

        if user_data.full_name is not None:
            user.full_name = user_data.full_name

        if user_data.password is not None:
            user.hashed_password = get_password_hash(
                user_data.password
            )

        if user_data.is_active is not None:
            user.is_active = user_data.is_active

        if user_data.is_superuser is not None:
            user.is_superuser = user_data.is_superuser

        db.commit()
        db.refresh(user)

        return user

    @staticmethod
    def delete_user(
        db: Session,
        user_id: UUID,
    ):
        user = (
            db.query(User)
            .filter(User.id == user_id)
            .first()
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found",
            )

        db.delete(user)
        db.commit()

        return {
            "message": "User deleted successfully"
        }