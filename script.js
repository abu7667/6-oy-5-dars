// Elementlar
const todoInput = document.getElementById("todoInput");
const sendBtn = document.getElementById("sendBtn");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const themeToggle = document.getElementById("themeToggle");

// LocalStorage dan ma'lumotlarni olish
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Saqlash funksiyasi
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Yangi todo qo'shish
function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return;

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();
  todoInput.value = "";
}

// Todo ro'yxatini chiqarish
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check-box";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleComplete(todo.id));

    // Matn
    const noteText = document.createElement("span");
    noteText.className = "note-text";
    noteText.textContent = todo.text;
    noteText.style.textDecoration = todo.completed ? "line-through" : "none";

    // Action buttons
    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = "✏️";
    editBtn.addEventListener("click", () => editTodo(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(noteText);
    li.appendChild(actions);

    // Qidiruv uchun
    li.dataset.text = todo.text.toLowerCase();

    todoList.appendChild(li);
  });
}

// Todo tug'ilganligini o'zgartirish
function toggleComplete(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      todo.completed = !todo.completed;
    }
    return todo;
  });
  saveTodos();
  renderTodos();
}

// Todo o'chirish
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
  showToast("Note deleted!");
}

// Todo tahrirlash
function editTodo(id) {
  const todo = todos.find(t => t.id === id);
  const newText = prompt("Edit note:", todo.text);
  if (newText && newText.trim() !== "") {
    todo.text = newText.trim();
    saveTodos();
    renderTodos();
    showToast("Note updated!");
  }
}

// Qidiruv
function searchNotes() {
  const query = searchInput.value.toLowerCase();
  const filteredTodos = todos.filter(todo => 
    todo.text.toLowerCase().includes(query)
  );

  todoList.innerHTML = "";

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check-box";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleComplete(todo.id));

    const noteText = document.createElement("span");
    noteText.className = "note-text";
    noteText.textContent = todo.text;
    noteText.style.textDecoration = todo.completed ? "line-through" : "none";

    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = "✏️";
    editBtn.addEventListener("click", () => editTodo(todo.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "🗑️";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(noteText);
    li.appendChild(actions);

    todoList.appendChild(li);
  });
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.innerHTML = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

sendBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});

searchBtn.addEventListener("click", searchNotes);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchNotes();
});

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 2000);
}


renderTodos();