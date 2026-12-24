import httpx

response = httpx.get("http://127.0.0.1:8000/health")

print(response.status_code)
print(response.json())


response = httpx.get("http://127.0.0.1:8000/tasks")

print(response.status_code)
print(response.json())


response = httpx.post(
    "http://127.0.0.1:8000/tasks",
    json={"title": "Learn HTTPX", "completed": False}
)

print(response.status_code)
print(response.json())


response = httpx.get("http://127.0.0.1:8000/tasks/1")

print(response.status_code)
print(response.json())


response = httpx.patch(
    "http://127.0.0.1:8000/tasks/1",
    json={"completed": True}
)

print(response.status_code)
print(response.json())


response = httpx.delete("http://127.0.0.1:8000/tasks/1")

print(response.status_code)
print(response.json())


response = httpx.get("http://127.0.0.1:8000/tasks")

print(response.status_code)
print(response.json())