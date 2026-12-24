from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel

router = APIRouter()

class Task(BaseModel):
    title: str
    completed: bool = False

class TaskUpdate(BaseModel):
    title: str = None
    completed: bool = None

def write_audit_log(message: str):
    with open("audit.log", "a") as file:
        file.write(message + "\n")

tasks = []
next_task_id = 1

@router.get("/tasks")
def get_tasks():
    return tasks

@router.post("/tasks", status_code=201)
def create_task(task: Task, background_tasks: BackgroundTasks):
    global next_task_id

    task_data = task.model_dump()
    task_data["id"] = next_task_id
    next_task_id += 1
    
    tasks.append(task_data)
    background_tasks.add_task(
        write_audit_log,
        f"Created task: {task_data["title"]}"
    )
    return task_data

@router.get("/tasks/{task_id}")
def get_task(task_id: int):
    for task in tasks:
        
        if task["id"] == task_id:
            return task
    
    raise HTTPException(status_code=404, detail="Task not found")

@router.patch("/tasks/{task_id}")
def update_task(task_id: int, updated_data: TaskUpdate):
    for task in tasks:
        
        if task["id"] == task_id:
            update_fields = updated_data.model_dump(exclude_unset=True)
            task.update(update_fields)
            return task
    
    raise HTTPException(status_code=404, detail="Task not found")

@router.put("/tasks/{task_id}")
def replace_task(task_id: int, updated_task: Task):
    for i, task in enumerate(tasks):

        if task["id"] == task_id:
            task_data = updated_task.model_dump()
            task_data["id"] = task_id
            tasks[i] = task_data
            return task_data

    raise HTTPException(status_code=404, detail="Task not found")

@router.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    for task in tasks:
    
        if task["id"] == task_id:
            tasks.remove(task)
            return {"message": "Task deleted successfully"}
    
    raise HTTPException(status_code=404, detail="Task not found")