/* let tasks = [
  {
    id: 1,
    name: "Reading",
    status: false,
  },
  {
    id: 2,
    name: "Playing",
    status: true,
  },
  {
    id: 3,
    name: "Writing",
    status: false,
  },
];

console.log(JSON.stringify(tasks))

function loadTask() {
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";
    tasks.forEach((task, index) => {
        tbody.innerHTML += `<tr>
        <td>${index+1}</td>
        <td>${task.name}</td>
        <td>${task.status?"completed" : "pending"}</td>
        </tr>`
    })
}

loadTask(); */

//Variable Declaration
const myModalElement = document.getElementById("MyModal");
const myModal = new bootstrap.Modal(myModalElement);
const btnAdd = document.getElementById("btnAdd");
const txtTask = document.getElementById("task");
const selectStatus = document.getElementById("status");
const taskForm = document.getElementById("myForm");
const btnSave = document.getElementById("btnSave");
const modalTitle = document.querySelector(".modal-title");
const searchInput = document.querySelector("#searchInput");

btnAdd.addEventListener("click", function () {
  modalTitle.innerHTML = "Add New Task";
  txtTask.value = "";
  selectStatus.value = "";
  myModal.show();
});

//Get data from LocalStorage
function getTasks() {
  let tasks = [];
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }
  return tasks;
}

//Render Task details in Table Format
function renderTasks(isForSearch = 0, filteredTask = []) {
  let tasks = [];
  if (isForSearch == 0) {
    tasks = getTasks();
  } else {
    tasks = filteredTask;
  }
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const row = `<tr>
        <td>${index + 1}</td>
         <td>${task.taskName}</td>
         <td>${task.status}</td>
         <td><button class="btn btn-sm btn-success" onclick="editTask(${task.id})"><i class="bi bi-pencil-square"></i></button></td>
         <td><button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})"><i class="bi bi-trash"></i></button></td>
        </tr>`;
    taskList.innerHTML += row;
  });
}

//Save Task Details in LocalStorage
function saveTask(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//Delete Task
function deleteTask(taskId) {
  //   console.log(taskId);
  if (confirm("Are you sure to delete.")) {
    const tasks = getTasks();
    const updatedTasks = tasks.filter((task) => task.id != taskId);
    saveTask(updatedTasks);
    renderTasks();
  }
}

//Form Data Submission
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const taskname = txtTask.value;
  const selectedStatus = selectStatus.value;
  const taskId = Number(btnSave.getAttribute("data-taskId"));
  //console.log(taskname, selectedStatus);

  if (taskname && selectedStatus) {
    if (taskId) {
      //if any, task need to update
      updateTask(taskId, taskname, selectedStatus);
    } else {
      //if 0, task need to add
      addTask(taskname, selectedStatus);
    }
    myModal.hide();
  } else {
    alert("Please enter task name and select status");
  }
});

//add new task
function addTask(taskName, status) {
  const tasks = getTasks();
  const newTask = {
    id: Date.now(),
    taskName,
    status,
  };
  //console.log(newTask);
  tasks.push(newTask);
  saveTask(tasks);
  renderTasks();
}

//update existing task
function updateTask(id, taskName, status) {
  const tasks = getTasks();
  const updatedTasks = tasks.map((task) => {
    if (task.id == id) {
      task.taskName = taskName;
      task.status = status;
    }
    return task;
  });
  saveTask(updatedTasks);
  renderTasks();
}

//edit task
function editTask(id) {
  const tasks = getTasks();
  const task = tasks.find((task) => task.id === id);
  if (task) {
    txtTask.value = task.taskName;
    selectStatus.value = task.status;
    btnSave.setAttribute("data-taskid", task.id);
    modalTitle.innerHTML = "Update Task";
    myModal.show();
  }
}

//search Function
searchInput.addEventListener("input", function () {
  const searchQuery = this.value.toLowerCase();
  //console.log(searchQuery);
  const tasks = getTasks();
  const filteredTask = tasks.filter((task) =>
    task.taskName.toLowerCase().includes(searchQuery),
  );
  renderTasks(1, filteredTask);
});

renderTasks();
