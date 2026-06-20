from pydantic import BaseModel, EmailStr, Field


class WaitlistRequest(BaseModel):
    model_config = {"extra": "forbid"}

    email: EmailStr = Field(..., max_length=254)


class WaitlistResponse(BaseModel):
    status: str
    message: str
