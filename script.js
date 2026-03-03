// Basic to-do list with localStorage

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const itemsLeftEl = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

let todos = [];
let currentFilter = "all"; // "all" | "active" | "completed"

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  try {
    const stored = localStorage.getItem("todos");
    if (stored) {
      todos = JSON.parse(stored);
    }
  } catch {
    todos = [];
  }
}

function updateItemsLeft() {
  const activeCount = todos.filter((t) => !t.completed).length;
  itemsLeftEl.textContent =
    activeCount === 1 ? "1 item left" : `${activeCount} items left`;
}

function applyFilter(todo) {
  if (currentFilter === "active") return !todo.completed;
  if (currentFilter === "completed") return todo.completed;
  return true;
}

function renderTodos() {
  listEl.innerHTML = "";

  todos.filter(applyFilter).forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;

    const main = document.createElement("div");
    main.className = "todo-main";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = todo.text;
    if (todo.completed) {
      textSpan.classList.add("completed");
    }

    main.appendChild(checkbox);
    main.appendChild(textSpan);

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "icon-btn delete";
    deleteBtn.title = "Delete task";
    deleteBtn.innerHTML = "&#10005;";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    actions.appendChild(deleteBtn);

    li.appendChild(main);
    li.appendChild(actions);
    listEl.appendChild(li);
  });

  updateItemsLeft();
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const newTodo = {
    id: Date.now().toString(),
    text: trimmed,
    completed: false,
  };

  todos.unshift(newTodo);
  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  renderTodos();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTodos();
  });
});

// Initialize
loadTodos();
renderTodos();

