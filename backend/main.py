from fastapi import FastAPI
from database import Base, engine
from routes.auth import router as auth_router
from routes.content import router as content_router
from routes.subscription import router as sub_router
from routes.admin import router as admin_router
from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(bind=engine)

app = FastAPI()
app.include_router(auth_router, prefix="/auth")
app.include_router(content_router, prefix="/content")
app.include_router(admin_router, prefix="/admin")

from routes.subscription import router as sub_router

app.include_router(sub_router, prefix="/subscriptions")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "API working"}