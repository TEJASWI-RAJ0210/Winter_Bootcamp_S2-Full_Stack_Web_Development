const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const statusMsg = document.querySelector("#status-msg");
const taskCount = document.querySelector("#task-count");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

// 1. Fetch initial tasks from a public API
async function fetchInitialTasks() {
  statusMsg.textContent = "Loading tasks...";
  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5",
    );
    if (!res.ok) throw new Error("Network error");
    tasks = await res.json();
    statusMsg.textContent = "";
    renderTasks();
  } catch (err) {
    statusMsg.textContent = "Could not load tasks. Add your own below!";
  }
}

// 2. Render tasks using .filter() and .map()
function renderTasks() {
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  taskList.innerHTML = filteredTasks
    .map(
      ({ id, title, completed }) => `
      <li class="task-item ${completed ? "done" : ""}" data-id="${id}">
        <span class="task-title">${title}</span>
        <button class="delete-btn" aria-label="Delete task">✕</button>
      </li>
    `,
    )
    .join("");

  // Use .reduce() to count active tasks
  const remaining = tasks.reduce(
    (count, task) => (!task.completed ? count + 1 : count),
    0,
  );
  taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

// 3. Add a new task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  const newTask = { id: Date.now(), title, completed: false };
  tasks = [newTask, ...tasks]; // Spread operator (immutable update!)
  taskInput.value = "";
  renderTasks();
});

// 4. Toggle complete / Delete (Event Delegation)
taskList.addEventListener("click", (e) => {
  const li = e.target.closest(".task-item");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
  }
  renderTasks();
});

// 5. Filter buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

fetchInitialTasks();
