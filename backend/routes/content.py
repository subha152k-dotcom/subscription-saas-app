from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models import Content, User
from schemas import ContentCreate
from auth_utils import get_current_user
from models import Subscription
from datetime import datetime
router = APIRouter()


@router.post("/")
def create_content(data: ContentCreate, user=Depends(get_current_user)):
    if user.get("role") != "creator":
        raise HTTPException(status_code=403, detail="Only creators allowed")

    db: Session = SessionLocal()
    db_user = db.query(User).filter(User.email == user.get("sub")).first()

    new_content = Content(
        title=data.title,
        description=data.description,
        content=data.content,
        is_premium=data.is_premium,
        creator_id=db_user.id
    )

    db.add(new_content)
    db.commit()
    db.refresh(new_content)

    return {"message": "Content created"}



@router.get("/")
def get_all_content():
    db: Session = SessionLocal()
    data = db.query(Content).all()
    return data


@router.get("/{id}")
def get_content(id: int, user=Depends(get_current_user)):
    db: Session = SessionLocal()
    data = db.query(Content).filter(Content.id == id).first()

    if not data:
        raise HTTPException(status_code=404, detail="Not found")

    
    if data.is_premium:
        db_user = db.query(User).filter(User.email == user.get("sub")).first()

        sub = db.query(Subscription).filter(
            Subscription.user_id == db_user.id,
            Subscription.creator_id == data.creator_id,
            Subscription.status == "active",
            Subscription.expiry_date > datetime.utcnow()
        ).first()

        if not sub:
            raise HTTPException(status_code=403, detail="Subscribe to access")

    return data

@router.put("/{id}")
def update_content(id: int, data: ContentCreate, user=Depends(get_current_user)):
    db: Session = SessionLocal()
    content = db.query(Content).filter(Content.id == id).first()

    if not content:
        raise HTTPException(status_code=404, detail="Not found")

    if user.get("role") != "creator":
        raise HTTPException(status_code=403, detail="Not allowed")

    content.title = data.title
    content.description = data.description
    content.content = data.content
    content.is_premium = data.is_premium

    db.commit()
    return {"message": "Updated"}



@router.delete("/{id}")
def delete_content(id: int, user=Depends(get_current_user)):
    db: Session = SessionLocal()
    content = db.query(Content).filter(Content.id == id).first()

    if not content:
        raise HTTPException(status_code=404, detail="Not found")

    if user.get("role") != "creator":
        raise HTTPException(status_code=403, detail="Not allowed")

    db.delete(content)
    db.commit()

    return {"message": "Deleted"}