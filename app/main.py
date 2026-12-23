from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import JSONResponse
from app.routers import tasks
import time

app = FastAPI()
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
    return {"status": "healthy"}