const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");
const dueDate = document.getElementById("dueDate");
const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");
const themeBtn = document.getElementById("themeBtn");

// Load tasks when page opens
loadTasks();
loadTheme();

addBtn.addEventListener("click", addTask);
todoInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
clearBtn.addEventListener("click", clearAllTasks);
allBtn.addEventListener("click", showAllTasks);
completedBtn.addEventListener("click", showCompletedTasks);
pendingBtn.addEventListener("click", showPendingTasks);
themeBtn.addEventListener("click", toggleTheme);

function addTask() {
    const taskText = todoInput.value.trim();
  const date = dueDate.value;  

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

  createTask(taskText, false, date);  

 saveTask(taskText, false, date);  

    todoInput.value = "";
  dueDate.value = "";  
}

 function createTask(taskText, completed = false, date = "") {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
   checkbox.checked = completed; 

checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
        li.classList.add("completed");
    } else {
        li.classList.remove("completed");
    }

    saveAllTasks();
  updateCompletedCount();  
});

  const taskSpan = document.createElement("span");

if (date) {
    taskSpan.textContent = `${taskText} (Due: ${date})`;
} else {
    taskSpan.textContent = taskText;
}  
   if (completed) {
    li.classList.add("completed");
} 
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.classList.add("edit-btn");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
editBtn.addEventListener("click", () => {
    const newTask = prompt("Edit your task:", taskSpan.textContent);

    if (newTask === null || newTask.trim() === "") {
        return;
    }

    taskSpan.textContent = newTask;
    saveAllTasks();
});
    deleteBtn.addEventListener("click", () => {
        li.remove();
        deleteTask(taskText);
      updateTaskCount();
     updateCompletedCount();   
    });

  li.appendChild(checkbox);
li.appendChild(taskSpan);
li.appendChild(editBtn);
li.appendChild(deleteBtn);  

    todoList.appendChild(li);
updateTaskCount();
updateCompletedCount();
}

function saveTask(task, completed = false, date = "") {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push({
    text: task,
    completed: completed,
    date: date
});  

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    createTask(task.text, task.completed, task.date);
});  

    updateTaskCount();
    updateCompletedCount();
}

function deleteTask(taskToDelete) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


  tasks = tasks.filter(task => task.text !== taskToDelete);  

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function saveAllTasks() {
    const tasks = [];

    todoList.querySelectorAll("li").forEach(li => {
        const taskText = li.querySelector("span").textContent;
        const completed = li.querySelector("input").checked;

        tasks.push({
            text: taskText,
            completed: completed
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateTaskCount() {
    const totalTasks = todoList.children.length;
    taskCount.textContent = `Tasks: ${totalTasks}`;
}
function clearAllTasks() {
    todoList.innerHTML = "";

  localStorage.setItem("tasks", JSON.stringify([]));  

    updateTaskCount();
  updateCompletedCount();  
} 
function showAllTasks() {
    const tasks = todoList.querySelectorAll("li");

    tasks.forEach(task => {
        task.style.display = "flex";
    });
}

function showCompletedTasks() {
    const tasks = todoList.querySelectorAll("li");

    tasks.forEach(task => {
        const checkbox = task.querySelector("input");

        if (checkbox.checked) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
}

function showPendingTasks() {
    const tasks = todoList.querySelectorAll("li");

    tasks.forEach(task => {
        const checkbox = task.querySelector("input");

        if (!checkbox.checked) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
}function updateCompletedCount() {
    const tasks = todoList.querySelectorAll("li");
    const completedTasks = todoList.querySelectorAll("input:checked");

    completedCount.textContent =
        `Completed: ${completedTasks.length} / ${tasks.length}`;
}
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
}