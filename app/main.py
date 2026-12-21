from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Task(BaseModel):
    title: str
    completed: bool = False

class TaskUpdate(BaseModel):
    title: str = None
    completed: bool = None

tasks = []
next_task_id = 1

@app.get("/")
def root():
    return {"message": "Welcome to TaskFlow API"}

@app.get("/tasks")
def get_tasks():
    return tasks

@app.post("/tasks", status_code=201)
def create_task(task: Task):
    global next_task_id

    task_data = task.model_dump()
    task_data["id"] = next_task_id
    next_task_id += 1
    
    tasks.append(task_data)
    return task_data

@app.get("/tasks/{task_id}")
def get_task(task_id: int):
    for task in tasks:
        
        if task["id"] == task_id:
            return task
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.patch("/tasks/{task_id}")
def update_task(task_id: int, updated_data: TaskUpdate):
    for task in tasks:
        
        if task["id"] == task_id:
            update_fields = updated_data.model_dump(exclude_unset=True)
            task.update(update_fields)
            return task
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.put("/tasks/{task_id}")
def replace_task(task_id: int, updated_task: Task):
    for i, task in enumerate(tasks):

        if task["id"] == task_id:
            task_data = updated_task.model_dump()
            task_data["id"] = task_id
            tasks[i] = task_data
            return task_data

    raise HTTPException(status_code=404, detail="Task not found")


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    for task in tasks:
    
        if task["id"] == task_id:
            tasks.remove(task)
            return {"message": "Task deleted successfully"}
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.get("/health")
def health_check():
    return {"status": "healthy"}