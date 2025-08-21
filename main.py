from fastapi import FastAPI
from auth import router as auth_router
from items import router as items_router

app = FastAPI()

app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(items_router, tags=["items"])
