/*
  SAMPLE DATA (frontend demo only)
  --------------------------------
  Later, your FastAPI backend will send this same data as JSON.
  Field names match the form fields in index.html.
*/

// Numbers for the four summary cards. They describe 24 imaginary tasks,
// while the list below holds only 8 of them.
const SUMMARY = { total: 24, pending: 9, in_progress: 6, completed: 9 };

// The logged-in user. Used to pick the rows for "My Tasks".
const CURRENT_USER = "Demo User";

// "status" is Pending, In Progress or Completed. "progress" is a percentage.
// "due_date" uses YYYY-MM-DD, the same format FastAPI uses for a date.
const TASKS = [
  { id: 1, title: "Design database schema", category: "Backend", assignee: "Demo User", priority: "High", status: "Completed", due_date: "2026-12-11" },
  { id: 2, title: "Build task CRUD endpoints", category: "Backend", assignee: "Demo User", priority: "High", status: "In Progress", due_date: "2026-12-19", progress: 60 },
  { id: 3, title: "Add request validation", category: "Backend", assignee: "Demo User", priority: "Medium", status: "Pending", due_date: "2026-12-22" },
  { id: 4, title: "Write API documentation", category: "Documentation", assignee: "Asha Rai", priority: "Low", status: "Pending", due_date: "2026-12-28" },
  { id: 5, title: "Test dashboard on mobile", category: "Testing", assignee: "Ben Carter", priority: "Medium", status: "In Progress", due_date: "2026-12-21", progress: 35 },
  { id: 6, title: "Set up user authentication", category: "Backend", assignee: "Demo User", priority: "High", status: "Pending", due_date: "2026-12-24" },
  { id: 7, title: "Plan sprint review", category: "Planning", assignee: "Asha Rai", priority: "Medium", status: "Pending", due_date: "2026-12-18" },
  { id: 8, title: "Create project wireframes", category: "Design", assignee: "Ben Carter", priority: "Low", status: "Completed", due_date: "2026-12-09" },
];

const CATEGORIES = [
  { name: "Backend", task_count: 10 },
  { name: "Testing", task_count: 5 },
  { name: "Documentation", task_count: 4 },
  { name: "Planning", task_count: 3 },
  { name: "Design", task_count: 2 },
];
