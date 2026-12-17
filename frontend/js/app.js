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
      <td>${badge(task.priority, PRIORITY_COLORS[task.priority])}</td>
      <td>${badge(task.status, STATUS_COLORS[task.status])}</td>
      <td>${formatDate(task.due_date)}</td>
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

// New task form. Nothing is saved yet.
document.getElementById("task-form").addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser from reloading the page
  // Later: send the form to FastAPI here (see README.md).
});

// Draw the dashboard
showSummary(SUMMARY);
showAllTasks(TASKS);
showMyTasks(TASKS);
showInProgress(TASKS);
showCompleted(TASKS);
showCategories(CATEGORIES);
showDeadlines(TASKS);
