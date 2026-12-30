# Backend intern course
## Overview:
This is a repository documenting and tracking my learnings and progress in this 2 month internship course at Codavatar.

## Tools and Technologies used:
- Python (3.12.10)
- Poetry (2.5.3)
- Git (2.50.1)
- Visual Studio Code
- Terminal
- FastAPI
- Starlette
- Pydantic
- Uvicorn
- HTTPX
- python-dotenv
- Docker and Docker Compose
- PostgreSQL
- SQLAlchemy
- Alembic
- MongoDB
- PyMongo
- DBeaver
- MongoDB Compass

## Tools and Technologies setup:
### 1. Python:
Python is a high-level, interpreted, general-purpose programming language that was first released in 1991. It has a simple and readable syntax, which makes it relatively easy to learn and understand. Python supports multiple programming paradigms, including object-oriented and procedural programming. Its readable syntax and extensive libraries make it useful for application development, automation, data analysis and artificial intelligence.

#### Download and setup:
To download the specific Python version used in this project, visit: https://www.python.org/downloads/release/python-31210/. Alternatively, other versions of Python can also be downloaded from the official website.

After installation, Python can be verified by running **"python --version"** or **"python3 --version"** in the terminal, depending on the operating system and installation configuration.

### 2. Poetry:
Poetry is a Python dependency management and packaging tool that handles installing dependencies, managing virtual environments and packaging Python projects. It uses the **"pyproject.toml"** file to store project configuration and dependency information, while **"poetry.lock"** records the exact versions of the installed dependencies. Poetry supports Linux, macOS and Windows.

#### Download and setup:
If pipx is available then the following commands can be run in the terminal one line at a time for Poetry installation:

python -m pip install --user pipx

python -m pipx ensurepath

pipx install poetry

And if pipx is not available then the following command can be run in the terminal for Poetry installation:

python -m pip install --user poetry

After Poetry is installed it can be verified by running **"poetry --version"** on the terminal

### 3. Git:
Git is a distributed version control system that helps developers track and manage changes to their code over time. It allows multiple developers to collaborate on the same project, keep track of different versions and restore previous versions when needed.

#### Download and setup:
To download Git on Windows, visit: https://git-scm.com/install/windows. The download links for other operating systems can also be found within the same link. 

After Git is downloaded follow the instructions for the installation process as instructed. After the installation is done it can be checked whether or not Git has been installed on the device by running **"git --version"** on the terminal

### 4. Visual Studio Code:
Visual Studio Code, also known as VS Code, is a free, cross-platform source code editor developed by Microsoft for Windows, macOS and Linux. It provides useful features for software development, including syntax highlighting, debugging, code refactoring and integrated version control through Git.

#### Download and setup:
To download Visual Studio Code, visit: https://code.visualstudio.com/download. After VS Code is downloaded follow the instructions for the installation process as instructed. Once it's done VS Code will be ready for use.

## Weekly objectives:
### Week 1, Development and Environment Setup
#### Main objective of Week 1:
To build a clean backend development base before moving forward to working with the frameworks.

#### Tools and Technologies introduced on Week 1:
- Python
- Git
- Poetry
- VS Code
- Terminal
- .env files

#### Practical work of Week 1:
During Week 1, a clean backend development environment was set up, including a properly structured repository with organized folders. A **pyproject.toml** file was created to manage project configuration and dependencies. Along with that, a **.gitignore** file was created to prevent Git from tracking unwanted or sensitive files, such as ".env" files and Python cache files.

A command-line Task Tracker was also developed using Python. The application allowed users to manage tasks through a menu displayed in the terminal. Users could perform the necessary CRUD operations, including adding, viewing, updating, and deleting tasks.

### Week 2, FastAPI and Starlette fundamentals
#### Main objective of Week 2:
To understand FastAPI for API development and Starlette as the lower-level ASGI foundation.

#### Tools and Technologies introduced on Week 2:
- FastAPI
- Starlette 
- Uvicorn
- Pydantic
- python-dotenv
- HTTPX

#### Practical work of Week 2:
During Week 2, a REST API for the TaskFlow Task Management System was developed using FastAPI. The API supports CRUD operations, allowing users to create, view, update, and delete tasks through different HTTP endpoints.

Pydantic models were used for request data validation, while HTTP status codes and custom exception handling were implemented to manage successful requests and errors consistently. The application was also organized using FastAPI's APIRouter to keep the task-related endpoints separate from the main application file.

Starlette concepts were explored and implemented, including middleware for request logging and response-time measurement, as well as background tasks for writing audit logs when new tasks are created.

HTTPX was used to test the API endpoints programmatically, including health checks and task operations. The basics of ASGI, Uvicorn, asynchronous execution, dependencies, and application lifespan were also covered.

### Week 3, Database Integration and Management

#### Main objective of Week 3:
To understand database integration and management by connecting the TaskFlow backend to PostgreSQL and MongoDB, while learning how to manage database structures and relationships.

#### Tools and Technologies introduced on Week 3:
- Docker and Docker Compose
- PostgreSQL
- SQLAlchemy
- Alembic
- MongoDB
- PyMongo
- DBeaver
- MongoDB Compass

#### Practical work of Week 3:
During Week 3, PostgreSQL and MongoDB were configured using Docker Compose to provide separate database services for the TaskFlow application.

SQLAlchemy was integrated with FastAPI to handle communication with PostgreSQL. Database models were created for users, tasks, projects, and memberships, with relationships established using primary keys, foreign keys, and SQLAlchemy relationships.

Alembic was introduced to manage database schema changes through migrations. Initial migrations were created and applied to generate the required tables and relationships in PostgreSQL.

MongoDB was integrated using PyMongo to store task activity and audit records separately from the main application data. Basic MongoDB operations were explored, including inserting, retrieving, updating, and deleting documents, as well as using filters and indexes.

Database health checks were also implemented through the **"/health"** endpoint to verify PostgreSQL and MongoDB connectivity and report their individual statuses.