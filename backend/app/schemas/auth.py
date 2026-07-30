from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: int | None = None
    email: EmailStr | None = None


class ChangePassword(BaseModel):
    old_password: str
    new_password: str


class RefreshToken(BaseModel):
    refresh_token: str