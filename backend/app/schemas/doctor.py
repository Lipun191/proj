from pydantic import BaseModel, EmailStr, ConfigDict


# Base Schema
class DoctorBase(BaseModel):
    name: str
    specialization: str
    experience: int
    email: EmailStr
    phone: str
    department_id: int


# Create Schema
class DoctorCreate(DoctorBase):
    pass


# Update Schema
class DoctorUpdate(BaseModel):
    name: str | None = None
    specialization: str | None = None
    experience: int | None = None
    email: EmailStr | None = None
    phone: str | None = None
    department_id: int | None = None


# Response Schema
class DoctorResponse(DoctorBase):
    id: int

    model_config = ConfigDict(from_attributes=True)