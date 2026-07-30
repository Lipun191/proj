from pydantic import BaseModel, EmailStr, ConfigDict, Field


# Base Schema
class PatientBase(BaseModel):
    name: str
    age: int = Field(ge=0, le=150)
    gender: str
    phone: str
    email: EmailStr
    address: str | None = None
    doctor_id: int


# Create Patient
class PatientCreate(PatientBase):
    pass


# Update Patient
class PatientUpdate(BaseModel):
    name: str | None = None
    age: int | None = Field(default=None, ge=0, le=150)
    gender: str | None = None
    phone: str | None = None
    email: EmailStr | None = None
    address: str | None = None
    doctor_id: int | None = None


# Doctor details inside Patient Response
class DoctorResponse(BaseModel):
    id: int
    name: str
    specialization: str

    model_config = ConfigDict(from_attributes=True)


# Patient Response
class PatientResponse(PatientBase):
    id: int
    doctor: DoctorResponse | None = None

    model_config = ConfigDict(from_attributes=True)