from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.auth import (
    LoginRequest,
    RefreshToken,
    Token,
)
from app.services.auth import AuthService

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/login",
    response_model=Token,
    status_code=status.HTTP_200_OK,
)
def login(
    credentials: LoginRequest,
    db: Session = Depends(get_db),
):
    return AuthService.login(db, credentials)


@router.post(
    "/refresh",
    response_model=Token,
    status_code=status.HTTP_200_OK,
)
def refresh_token(
    token_data: RefreshToken,
    db: Session = Depends(get_db),
):
    return AuthService.refresh_token(
        db,
        token_data.refresh_token,
    )


@router.post(
    "/logout",
    status_code=status.HTTP_200_OK,
)
def logout():
    return {
        "message": "Logged out successfully"
    }