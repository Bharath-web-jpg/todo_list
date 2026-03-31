const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todolist");
const pagination = document.getElementById("pagination");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
const itemsPerPage = 3;
let currentPage = 1;

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  renderTodos();
  renderPagination();
});

addBtn.addEventListener("click", () => {
  const task = todoInput.value.trim();
  if (task == "") {
    showErrorMessage("Please enter a task.");
    return;
  }

  todos.unshift(task);
  saveTodos();
  todoInput.value = "";
  currentPage = 1;
  renderTodos();
  renderPagination();
});

function renderTodos() {
  todoList.innerHTML = "";
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const currentTodos = todos.slice(start, end);

  currentTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const taskText = document.createElement("span");
    taskText.className = "todo-text";
    taskText.textContent = todo;

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = '<i class="fas fa-pencil-alt"></i> Edit';
    editBtn.addEventListener("click", () =>
      editTask(start + index, li, taskText),
    );

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Delete';
    deleteBtn.addEventListener("click", () => deleteTask(start + index));

    li.appendChild(taskText);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

function renderPagination() {
  pagination.innerHTML = "";
  const totalPages = Math.ceil(todos.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = "pagination-btn";
    btn.textContent = i;
    btn.disabled = i === currentPage;
    btn.addEventListener("click", () => {
      currentPage = i;
      renderTodos();
      renderPagination();
    });

    pagination.appendChild(btn);
  }
}

function editTask(index, li, taskText) {
  const input = document.createElement("input");
  input.type = "text";
  input.value = todos[index];
  input.className = "edit-input";

  const saveBtn = document.createElement("button");
  const cancelBtn = document.createElement("button");
  saveBtn.className = "save-btn";
  saveBtn.innerHTML = '<i class="fas fa-check"></i> Save';
  cancelBtn.className = "cancel-btn";
  cancelBtn.innerHTML = '<i class="fas fa-times"></i> Cancel';

  li.innerHTML = "";
  li.appendChild(input);
  li.appendChild(saveBtn);
  li.appendChild(cancelBtn);

  saveBtn.addEventListener("click", () => {
    const updatedText = input.value.trim();
    if (updatedText !== "") {
      todos[index] = updatedText;
      saveTodos();
      renderTodos();
    } else {
      showErrorMessage("Task cannot be empty.");
    }
  });

  cancelBtn.addEventListener("click", () => {
    renderTodos();
  });
}

function deleteTask(index) {
  todos.splice(index, 1);
  saveTodos();
  if ((currentPage - 1) * itemsPerPage >= todos.length) {
    currentPage = Math.max(currentPage - 1, 1);
  }
  renderTodos();
  renderPagination();
}

function showErrorMessage(message) {
  const errorMessage = document.querySelector(".error-message");
  errorMessage.textContent = message;
  errorMessage.style.display = "block";

  setTimeout(() => {
    errorMessage.style.display = "none";
  }, 3000);
}
