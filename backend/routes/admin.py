from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models import User, Content, Subscription
from auth_utils import admin_only

router = APIRouter()


@router.get("/analytics/summary")
def get_summary(user=Depends(admin_only)):
    db: Session = SessionLocal()

    total_users = db.query(User).count()
    total_content = db.query(Content).count()
    total_subs = db.query(Subscription).count()

    return {
        "total_users": total_users,
        "total_content": total_content,
        "total_subscriptions": total_subs
    }


@router.get("/users")
def get_users(user=Depends(admin_only)):
    db: Session = SessionLocal()
    users = db.query(User).all()
    return users


@router.delete("/users/{id}")
def delete_user(id: int, user=Depends(admin_only)):
    db: Session = SessionLocal()

    u = db.query(User).filter(User.id == id).first()

    if not u:
        return {"message": "User not found"}

    db.delete(u)
    db.commit()

    return {"message": "User deleted"}




@router.get("/users")
def get_users(user=Depends(admin_only)):
    db: Session = SessionLocal()
    return db.query(User).all()


@router.delete("/users/{id}")
def delete_user(id: int, user=Depends(admin_only)):
    db: Session = SessionLocal()
    u = db.query(User).filter(User.id == id).first()

    if not u:
        return {"message": "User not found"}

    db.delete(u)
    db.commit()
    return {"message": "User deleted"}



@router.patch("/users/{id}/block")
def block_user(id: int, user=Depends(admin_only)):
    db: Session = SessionLocal()

    u = db.query(User).filter(User.id == id).first()

    if not u:
        return {"message": "User not found"}

    u.is_blocked = True
    db.commit()

    return {"message": "User blocked"}


@router.get("/content")
def get_all_content(user=Depends(admin_only)):
    db: Session = SessionLocal()
    return db.query(Content).all()

@router.delete("/content/{id}")
def delete_content(id: int, user=Depends(admin_only)):
    db: Session = SessionLocal()

    content = db.query(Content).filter(Content.id == id).first()

    if not content:
        return {"message": "Content not found"}

    db.delete(content)
    db.commit()

    return {"message": "Content removed"}



@router.get("/subscriptions")
def get_all_subs(user=Depends(admin_only)):
    db: Session = SessionLocal()
    return db.query(Subscription).all()



@router.get("/analytics/revenue")
def revenue(user=Depends(admin_only)):
    db: Session = SessionLocal()

    total = db.query(Subscription).filter(Subscription.status == "active").count()

    return {"total_revenue": total * 100}  