from typing import Optional

from pydantic import BaseModel, ConfigDict


# Base Schema
class DepartmentBase(BaseModel):
    name: str
    description: Optional[str] = None


# Create Schema
class DepartmentCreate(DepartmentBase):
    pass


# Update Schema
class DepartmentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None


# Response Schema
class DepartmentResponse(DepartmentBase):
    id: int

    model_config = ConfigDict(from_attributes=True)