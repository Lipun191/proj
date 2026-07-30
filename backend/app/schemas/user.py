from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    full_name: Optional[str] = None
    is_active: bool = True
    is_superuser: bool = False


# Create User
class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


# Update User
class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    username: Optional[str] = Field(
        default=None,
        min_length=3,
        max_length=50,
    )
    full_name: Optional[str] = None
    password: Optional[str] = Field(
        default=None,
        min_length=8,
    )
    is_active: Optional[bool] = None
    is_superuser: Optional[bool] = None


# User Response
class UserResponse(UserBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)