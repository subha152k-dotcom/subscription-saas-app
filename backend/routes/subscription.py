from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from database import SessionLocal
from models import Subscription, User
from auth_utils import get_current_user

router = APIRouter()

@router.post("/subscribe/{creator_id}")
def subscribe(creator_id: int, user=Depends(get_current_user)):
    db: Session = SessionLocal()

    db_user = db.query(User).filter(User.email == user.get("sub")).first()

    new_sub = Subscription(
        user_id=db_user.id,
        creator_id=creator_id,
        status="active",
        start_date=datetime.utcnow(),
        expiry_date=datetime.utcnow() + timedelta(days=30)
    )

    db.add(new_sub)
    db.commit()

    return {"message": "Subscribed successfully"}