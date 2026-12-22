from fastapi import FastAPI
from app.routers import tasks

app = FastAPI()
app.include_router(tasks.router)

@app.get("/")
def root():
    return {"message": "Welcome to TaskFlow API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}