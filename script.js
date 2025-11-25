// Select Elements
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const categorySelect = document.getElementById("category");

// Array to store todos
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Add Todo

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    const category = categorySelect.value;

    if (text === "") return alert("Please enter a task");

    const todo = {
        id: Date.now(),
        text,
        category,
        completed: false,
        date: new Date().toLocaleString()
    };

    todos.push(todo);
    saveTodos();
    renderTodos();

    input.value = "";
});

// Render Todos

function renderTodos(filter = "all") {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (filter === "completed") {
        filteredTodos = todos.filter(t => t.completed);
    } else if (filter === "pending") {
        filteredTodos = todos.filter(t => !t.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div class="todo-left">
                <span class="todo-title">${todo.text}</span>
                <span class="todo-category">${todo.category}</span>
                <span class="todo-date">${todo.date}</span>
            </div>

            <div class="todo-actions">
                <button onclick="toggleComplete(${todo.id})">✔</button>
                <button onclick="editTodo(${todo.id})">✎</button>
                <button onclick="deleteTodo(${todo.id})">🗑</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

renderTodos();

// Mark as Completed

function toggleComplete(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    saveTodos();
    renderTodos();
}

// Edit Todo

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    const newText = prompt("Edit your task:", todo.text);

    if (newText !== null && newText.trim() !== "") {
        todo.text = newText.trim();
        saveTodos();
        renderTodos();
    }
}

// Delete Todo

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

// Filter Buttons

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");

        renderTodos(btn.dataset.filter);
    });
});

// Save to LocalStorage

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
