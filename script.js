let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask() {
  let text = document.getElementById("taskInput").value;
  let date = document.getElementById("taskDate").value;
  let time = document.getElementById("taskTime").value;
  let priority = document.getElementById("priority").value;

  if (text.trim() === "") return;

  let task = { text, date, time, priority, completed: false };
  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
  document.getElementById("taskInput").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskTime").value = "";
  displayTasks();
}

function displayTasks() {
  let list = document.getElementById("taskList");
  let search = document.getElementById("searchInput").value.toLowerCase();

  list.innerHTML = "";

  let priorityOrder = {
    high: 1,
    medium: 2,
    low: 3
  };

  let sortedTasks = [...tasks].sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  sortedTasks.forEach((task) => {

    // ✅ FILTER (completed/pending)
    if (
      currentFilter === "completed" && !task.completed ||
      currentFilter === "pending" && task.completed
    ) {
      return;
    }

    // ✅ SEARCH FILTER
    if (!task.text.toLowerCase().includes(search)) {
      return;
    }

    let index = tasks.findIndex(t => t.id === task.id);

    let li = document.createElement("li");
    li.classList.add(task.priority);

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text} 
        ${task.date ? `📅 ${task.date}` : ""} 
        ${task.time ? `⏰ ${task.time}` : ""}
      </span>
      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
      <button onclick="editTask(${index})">✏️</button>
    `;

    list.appendChild(li);
  });

  updateProgress();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

displayTasks();


function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let total = tasks.length;

  let percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    `Progress: ${Math.round(percent)}%`;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function filterTasks(filter) {
  currentFilter = filter;
  displayTasks();
}

function editTask(index) {
  let newText = prompt("Edit task:", tasks[index].text);

  if (newText && newText.trim() !== "") {
    tasks[index].text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
  }
}