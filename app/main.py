from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.routers import tasks
import time

from sqlalchemy import text
from app.database import engine
from app.mongodb import client

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(tasks.router)

@app.middleware("http")
async def log_requests(request: Request,call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    print(f"{request.method} {request.url} - {response.status_code} - {process_time:4f}s")
    return response 

@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "message": exc.detail
        }
    )

@app.get("/")
def root():
    return {"message": "Welcome to TaskFlow API"}

@app.get("/health")
def health_check():
    databases = {}

    #Checking PostgreSQL
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        databases["postgresql"] = "healthy"
    except Exception:
        databases["postgresql"] = "not healthy"


    #Checking MongoDB
    try:
        client.admin.command("ping")
        databases["mongodb"] = "healthy"
    except Exception:
        databases["mongodb"] = "not healthy"


    overall_status = (
        "healthy"
        if all(value == "healthy" for value in databases.values())
        else "unhealthy"
    )

    status_code = 200 if overall_status == "healthy" else 503

    return JSONResponse(
        status_code = status_code,
        content = {
            "status": overall_status,
            "databases": databases
        }
    )