from fastapi import APIRouter
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User
from schemas import UserCreate
from fastapi import Depends, HTTPException
from auth_utils import get_current_user

router = APIRouter()

@router.post("/register")
def register(user: UserCreate):
    db: Session = SessionLocal()

    new_user = User(
        email=user.email,
        password=user.password,
        role=user.role
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created"}


from auth_utils import create_access_token
from fastapi import HTTPException

from fastapi.security import OAuth2PasswordRequestForm
from fastapi import Depends

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    db: Session = SessionLocal()

    db_user = db.query(User).filter(User.email == form_data.username).first()

    if not db_user or db_user.password != form_data.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": db_user.email, "role": db_user.role})

    return {"access_token": token, "token_type": "bearer"}


from auth_utils import admin_only

@router.get("/admin-test")
def admin_test(user=Depends(admin_only)):
    return {"message": "Admin access only"}


