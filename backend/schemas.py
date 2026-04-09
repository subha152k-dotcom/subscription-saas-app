from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str
    role: str

class ContentCreate(BaseModel):
    title: str
    description: str
    content: str
    is_premium: bool    