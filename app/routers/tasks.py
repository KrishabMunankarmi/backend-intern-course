from fastapi import APIRouter, HTTPException, BackgroundTasks, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models import Task as TaskModel
from app.mongodb import activities_collection
from datetime import date
from typing import Literal

router = APIRouter()

class Task(BaseModel):
    title: str
    description: str | None = None
    category: str | None = None
    priority: Literal["Low", "Medium", "High"] | None = None
    status: Literal["Pending", "In Progress", "Completed"] = "Pending"
    due_date: date | None = None


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: str | None = None
    priority: Literal["Low", "Medium", "High"] | None = None
    status: Literal["Pending", "In Progress", "Completed"] | None = None
    due_date: date | None = None

def write_audit_log(task_id: int, title: str):
    activities_collection.insert_one({
        "action": "task_created",
        "task_id": task_id,
        "title": title
    })

@router.get("/tasks")
def get_tasks(db: Session = Depends(get_db)):
    result = db.execute(select(TaskModel))
    return result.scalars().all()

@router.post("/tasks", status_code=201)
def create_task(task: Task, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    db_task = TaskModel(**task.model_dump())

    db.add(db_task)
    db.commit()
    db.refresh(db_task)

    background_tasks.add_task(
        write_audit_log,
        db_task.id,
        db_task.title
    )

    return db_task

@router.get("/tasks/{task_id}")
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.get(TaskModel, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    return task

@router.patch("/tasks/{task_id}")
def update_task(
    task_id: int,
    updated_data: TaskUpdate,
    db: Session = Depends(get_db)
):
    task = db.get(TaskModel, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    update_fields = updated_data.model_dump(exclude_unset=True)

    for key, value in update_fields.items():
        setattr(task, key, value)

    db.commit()
    db.refresh(task)

    return task

@router.put("/tasks/{task_id}")
def replace_task(
    task_id: int,
    updated_task: Task,
    db: Session = Depends(get_db)
):
    task = db.get(TaskModel, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    for key, value in updated_task.model_dump().items():
        setattr(task, key, value)

    db.commit()
    db.refresh(task)

    return task

@router.delete("/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.get(TaskModel, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()

    return {"message": "Task deleted successfully"}