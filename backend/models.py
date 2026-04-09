
from database import Base
from sqlalchemy import Column, Integer, String, Boolean

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String)
    is_blocked = Column(Boolean, default=False) 


from sqlalchemy import Boolean, ForeignKey
from sqlalchemy.orm import relationship

class Content(Base):
    __tablename__ = "contents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    content = Column(String)
    is_premium = Column(Boolean, default=False)

    creator_id = Column(Integer, ForeignKey("users.id"))

from sqlalchemy import DateTime
from datetime import datetime

class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    creator_id = Column(Integer)

    status = Column(String)  
    start_date = Column(DateTime, default=datetime.utcnow)
    expiry_date = Column(DateTime)        