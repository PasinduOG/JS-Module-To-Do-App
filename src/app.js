import Todo from "../model/Todo.js";

const todos = [];

const now = new Date();
const timestamp = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
}) + ' at ' + now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
});

document.getElementById("btnAdd").addEventListener("click", () => {
    const id = todos.length + 1;
    let tasks = document.getElementById("txtTask").value;
    let newTask = new Todo(id, tasks, "Pending", timestamp);
    todos.push(newTask);
    renderTasks();
});

document.getElementById("taskContainer").addEventListener("click", (e) => {
    const btn = e.target.closest(".btnRemove");
    if (!btn) return;

    const deleteId = btn.dataset.id;

    const index = todos.findIndex(t => t.id == deleteId);
    if (index != -1) {
        todos.splice(index, 1);
    }
    renderTasks();
});

function renderTasks() {
    let taskContainer = document.getElementById("taskContainer");
    taskContainer.innerHTML = "";

    if (todos.length != 0) {
        document.getElementById("taskCount").innerText = todos.length;
    } else {
        document.getElementById("taskCount").innerText = "0";

    }
    todos.forEach((todo) => {
        taskContainer.innerHTML += `
        <li class="list-group-item border-0 px-0 py-3">
            <div class="d-flex align-items-start gap-3">
                <input type="checkbox" class="form-check-input mt-1" id="todo${todo.id}">
                <div class="flex-grow-1">
                    <div class="fw-medium">${todo.todoName}</div>
                    <small class="text-muted">
                        <i class="far fa-clock me-1"></i>
                        <span class="task-timestamp">${timestamp}</span>
                    </small>
                </div>
                <button class="btn btn-sm btn-outline-danger rounded-circle">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </li>
    `;
        console.log(todo.id);

    });
}