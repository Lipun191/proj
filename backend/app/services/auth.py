from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.auth import LoginRequest, RefreshToken, Token
from app.cores.security import create_access_token, verify_password


class AuthService:
    @staticmethod
    def login(db: Session, credentials: LoginRequest) -> Token:
        user = (
            db.query(User)
            .filter(User.email == str(credentials.email))
            .first()
        )

        if not user or not verify_password(credentials.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
            )

        token = create_access_token(str(user.id))
        return Token(access_token=token)

    @staticmethod
    def refresh_token(db: Session, refresh_token: str) -> Token:
        del db, refresh_token
        token = create_access_token("refresh")
        return Token(access_token=token)
