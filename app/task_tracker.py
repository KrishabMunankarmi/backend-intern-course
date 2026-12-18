def display_menu():
    """
    Displays the main menu options to the user.
    """
    print("\nTask Tracker Menu:")
    print("1. Add Task")
    print("2. View Tasks")
    print("3. Complete Task")
    print("4. Delete Task")
    print("5. View Pending Tasks")
    print("6. Exit")

tasks = []
running = True
while running == True:
    display_menu()
    choice = input("Choose an option: ")
    
    
    if choice == '1':
        task = input("Enter the task: ")
        if task.strip():
            new_task = {"Title": task, "Completion Status": False}
            tasks.append(new_task)
            print("Task added successfully.")
        else:
            print("Task cannot be empty.")
    
    
    elif choice == '2':
        if tasks:
            print("Tasks:")
            for i, task in enumerate(tasks, start=1):
                status = "Completed" if task["Completion Status"] else "Incomplete"
                print(f"{i}. {task['Title']} - {status}")
        else:
            print("No tasks available.")
    
    
    elif choice == '3':
        if tasks:
            print("Tasks:")
            for i, task in enumerate(tasks, start=1):
                status = "Completed" if task["Completion Status"] else "Incomplete"
                print(f"{i}. {task['Title']} - {status}")
            try:
                task_index = int(input("Enter the task number to complete: ")) - 1
                if 0 <= task_index < len(tasks):
                    if tasks[task_index]["Completion Status"]:
                        print(f"Task already completed: {tasks[task_index]['Title']}")
                    else:
                        tasks[task_index]["Completion Status"] = True
                        print(f"Task completed: {tasks[task_index]['Title']}")
                else:
                    print("Invalid task number.")
            except ValueError:
                print("Please enter a valid task number.")
        else:
            print("No tasks available.")
    
    
    elif choice == '4':
        if tasks:
            print("Tasks:")
            for i, task in enumerate(tasks, start=1):
                status = "Completed" if task["Completion Status"] else "Incomplete"
                print(f"{i}. {task['Title']} - {status}")
            try:
                task_index = int(input("Enter the task number to delete: ")) - 1
                if 0 <= task_index < len(tasks):
                    print(f"Task deleted: {tasks.pop(task_index)['Title']}")
                else:
                    print("Invalid task number.")
            except ValueError:
                print("Please enter a valid task number.")
        else:
            print("No tasks available.")
    
    
    elif choice == '5':
        pending_tasks = [task for task in tasks if not task["Completion Status"]]
        if pending_tasks:
            print("Pending Tasks:")
            for i, task in enumerate(pending_tasks, start=1):
                print(f"{i}. {task['Title']}")
        else:
            print("No pending tasks.")
    
    
    elif choice == '6':
        print("Exiting...")
        running = False
    
    
    else:
        print("Invalid choice. Please select a valid option.")