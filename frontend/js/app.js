/*
  Puts the data from data.js onto the page.
  Each "show..." function fills one part of the dashboard.
*/

// Badge colours (Tabler colour names)
const STATUS_COLORS = { "Pending": "yellow", "In Progress": "blue", "Completed": "green" };
const PRIORITY_COLORS = { "High": "red", "Medium": "orange", "Low": "secondary" };

// Makes text safe to place inside HTML. Always use it for data that a user
// typed, otherwise someone could inject a script through a task title.
function escapeHtml(text) {
  const element = document.createElement("div");
  element.textContent = text;
  return element.innerHTML;
}

// "2026-12-11" becomes "Dec 11"
function formatDate(isoDate) {
  const date = new Date(isoDate + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function badge(text, color) {
  return `<span class="badge bg-${color}-lt">${escapeHtml(text)}</span>`;
}

// One row in a card list: title and small text on the left, extra on the right
function listItem(title, subtitle, rightSide) {
  return `
    <div class="list-group-item d-flex justify-content-between align-items-center gap-3">
      <div>${escapeHtml(title)}<div class="text-secondary small">${escapeHtml(subtitle)}</div></div>
      ${rightSide}
    </div>`;
}

// Writes HTML into the element with this id
function fill(id, htmlParts) {
  document.getElementById(id).innerHTML = htmlParts.join("");
}

function showSummary(summary) {
  document.getElementById("stat-total").textContent = summary.total;
  document.getElementById("stat-pending").textContent = summary.pending;
  document.getElementById("stat-in-progress").textContent = summary.in_progress;
  document.getElementById("stat-completed").textContent = summary.completed;
}


function showAllTasks(tasks) {
  fill("all-tasks-body", tasks.map((task) => `
    <tr>
      <td>${escapeHtml(task.title)}</td>
      <td>${escapeHtml(task.category)}</td>
      <td>${escapeHtml(task.assignee)}</td>
      <td>${badge(task.priority, PRIORITY_COLORS[task.priority] || "secondary")}</td>
      <td>${badge(task.status, STATUS_COLORS[task.status])}</td>
      <td>${task.due_date ? formatDate(task.due_date) : "—"}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" onclick="editTask(${task.id})">
          Edit
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${task.id})">
          Delete
        </button>
      </td>
    </tr>`));
}


// Unfinished tasks belonging to the current user
function showMyTasks(tasks) {
  const mine = tasks.filter((task) => task.assignee === CURRENT_USER && task.status !== "Completed");
  fill("my-tasks-list", mine.map((task) =>
    listItem(task.title, "Due " + formatDate(task.due_date), badge(task.status, STATUS_COLORS[task.status]))));
}

function showInProgress(tasks) {
  const active = tasks.filter((task) => task.status === "In Progress");
  fill("in-progress-list", active.map((task) => {
    const percent = Number(task.progress) || 0;
    const bar = `
      <div class="w-25">
        <div class="small text-end">${percent}%</div>
        <div class="progress progress-sm">
          <div class="progress-bar" style="width: ${percent}%" role="progressbar" aria-label="Progress" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"></div>
        </div>
      </div>`;
    return listItem(task.title, task.assignee, bar);
  }));
}

function showCompleted(tasks) {
  const done = tasks.filter((task) => task.status === "Completed");
  fill("completed-list", done.map((task) =>
    listItem(task.title, task.assignee + ", due " + formatDate(task.due_date), badge("Done", "green"))));
}

function showCategories(categories) {
  fill("categories-body", categories.map((category) => `
    <tr><td>${escapeHtml(category.name)}</td><td>${Number(category.task_count)}</td></tr>`));
}

// The next 5 unfinished tasks, earliest due date first
function showDeadlines(tasks) {
  const upcoming = tasks
    .filter((task) => task.status !== "Completed")
    .sort((a, b) => a.due_date.localeCompare(b.due_date))
    .slice(0, 5);
  fill("calendar-list", upcoming.map((task) =>
    listItem(task.title, task.category, `<span class="text-nowrap">${formatDate(task.due_date)}</span>`)));
}

document.getElementById("new-task-btn").addEventListener("click", () => {
  editingTaskId = null;

  document.getElementById("task-form").reset();
  document.getElementById("modal-task-title").textContent = "New task";
  document.getElementById("task-submit-btn").textContent = "Create task";
});

// Create a new task using the FastAPI backend
document.getElementById("task-form").addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();

  if (!title) {
    alert("Please enter a task title.");
    return;
  }

  const taskData = {
    title: title,
    description: document.getElementById("description").value.trim(),
    category: document.getElementById("category").value,
    priority: document.getElementById("priority").value,
    status: document.getElementById("status").value,
    due_date: document.getElementById("due_date").value || null
  };

  const isEditing = editingTaskId !== null;

  try {
    const response = await fetch(
      isEditing
        ? `http://127.0.0.1:8000/tasks/${editingTaskId}`
        : "http://127.0.0.1:8000/tasks",
      {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(taskData)
      }
    );

    if (!response.ok) {
      throw new Error("Failed to save task");
    }

    alert(isEditing ? "Task updated successfully!" : "Task created successfully!");

    editingTaskId = null;
    event.target.reset();

    document.getElementById("modal-task-title").textContent = "New task";
    document.getElementById("task-submit-btn").textContent = "Create task";

    const modalElement = document.getElementById("modal-task");

    document.activeElement.blur();

    tabler.Modal.getOrCreateInstance(modalElement).hide();

    await loadTasks();

  } catch (error) {
    console.error("Error saving task:", error);
    alert("Could not save task. Please try again.");
  }
});





// Load tasks from the FastAPI backend
async function loadTasks() {
  try {
    const response = await fetch("http://127.0.0.1:8000/tasks");

    if (!response.ok) {
      throw new Error("Failed to load tasks");
    }

    const data = await response.json();

    // Convert backend task data into the format used by the dashboard
    const tasks = data.map((task) => ({
      id: task.id,
      title: task.title,
      category: task.category || "—",
      assignee: "—",
      priority: task.priority || "—",
      status: task.status,
      due_date: task.due_date
    }));

    // Calculate summary values using actual database records
    const summary = {
      total: tasks.length,
      pending: tasks.filter((task) => task.status === "Pending").length,
      in_progress: tasks.filter((task) => task.status === "In Progress").length,
      completed: tasks.filter((task) => task.status === "Completed").length
    };

    showSummary(summary);
    showAllTasks(tasks);

  } catch (error) {
    console.error("Error loading tasks:", error);
  }
}


let editingTaskId = null;
const taskModalElement = document.getElementById("modal-task");

taskModalElement.addEventListener("hide.bs.modal", () => {
  if (taskModalElement.contains(document.activeElement)) {
    document.activeElement.blur();
  }
});



// Load an existing task into the form for editing
async function editTask(taskId) {
  try {
    const response = await fetch(`http://127.0.0.1:8000/tasks/${taskId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch task");
    }

    const task = await response.json();

    editingTaskId = task.id;

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description || "";
    document.getElementById("category").value = task.category || "Backend";
    document.getElementById("priority").value = task.priority || "Low";
    document.getElementById("status").value = task.status;
    document.getElementById("due_date").value = task.due_date || "";

    document.getElementById("modal-task-title").textContent = "Edit task";
    document.getElementById("task-submit-btn").textContent = "Update task";

    const modal = tabler.Modal.getOrCreateInstance(
      document.getElementById("modal-task")
    );

    modal.show();

  } catch (error) {
    console.error("Error loading task:", error);
    alert("Could not load task for editing.");
  }
}




// Delete an existing task
async function deleteTask(taskId) {
  const confirmed = confirm("Are you sure you want to delete this task?");

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`http://127.0.0.1:8000/tasks/${taskId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete task");
    }

    alert("Task deleted successfully!");

    await loadTasks();

  } catch (error) {
    console.error("Error deleting task:", error);
    alert("Could not delete task. Please try again.");
  }
}



loadTasks();