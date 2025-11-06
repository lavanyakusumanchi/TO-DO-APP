const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

function updateCounters() {
  const completedTasks = document.querySelectorAll(".completed").length;
  const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

  completedCounter.textContent = completedTasks;
  uncompletedCounter.textContent = uncompletedTasks;
}

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Please write down a task");
    console.log("no task added");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <label>
      <input type="checkbox">
      <span>${task}</span>
    </label>
    <span class="edit-btn">Edit</span>
    <span class="delete-btn">Delete</span>
    `;

  listContainer.appendChild(li);

  // clear the input field
  inputBox.value = "";

  // attach event listeners to the new task
  const checkbox = li.querySelector("input");
  const editBtn = li.querySelector(".edit-btn");
  const taskSpan = li.querySelector("span");
  const deleteBtn = li.querySelector(".delete-btn");

  // strike out the completed task
  checkbox.addEventListener("click", function () {
    li.classList.toggle("completed", checkbox.checked);
    updateCounters();
  });

  editBtn.addEventListener("click", function () {
    const update = prompt("Edit task:", taskSpan.textContent);
    if (update !== null) {
      taskSpan.textContent = update;
      li.classList.remove("completed");
      checkbox.checked = false;
      updateCounters();
    }
  });

  deleteBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete this task?")) {
      li.remove();
      updateCounters();
    }
  });
  updateCounters();
}

// add task when pressing Enter key
inputBox.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const inputButton = document.getElementById("input-button");
  const completeAllButton = document.getElementById("complete-all-button");
  const completeAllContainer = document.getElementById("complete-all-container");
  const taskList = document.getElementById("task-list");

  inputButton.addEventListener("click", addTask);
  completeAllButton.addEventListener("click", markAllAsCompleted);

  function addTask() {
    const taskText = inputBox.value.trim();

    if (taskText !== "") {
      const taskItem = document.createElement("li");
      const taskSpan = document.createElement("span");
      taskSpan.textContent = taskText;

      const completeButton = document.createElement("button");
      completeButton.textContent = "Completed";
      completeButton.classList.add("complete-btn");
      completeButton.addEventListener("click", () => {
        taskSpan.classList.add("completed");
        completeButton.style.display = "none";
        reopenButton.style.display = "inline";
        saveTasks();
        updateCounters();
      });

      const reopenButton = document.createElement("button");
      reopenButton.textContent = "Re-open";
      reopenButton.classList.add("reopen-btn");
      reopenButton.style.display = "none";
      reopenButton.addEventListener("click", () => {
        taskSpan.classList.remove("completed");
        reopenButton.style.display = "none";
        completeButton.style.display = "inline";
        saveTasks();
        updateCounters();
      });

      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      editButton.classList.add("edit-btn");
      editButton.addEventListener("click", () => {
        const newTaskText = prompt("Edit your task:", taskSpan.textContent);
        if (newTaskText !== null && newTaskText.trim() !== "") {
          taskSpan.textContent = newTaskText.trim();
          saveTasks();
        }
      });

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.classList.add("delete-btn");
      deleteButton.addEventListener("click", () => {
        taskItem.remove();
        saveTasks();
        updateCompleteAllButton();
        updateCounters();
      });

      taskItem.appendChild(taskSpan);
      taskItem.appendChild(completeButton);
      taskItem.appendChild(reopenButton);
      taskItem.appendChild(editButton);
      taskItem.appendChild(deleteButton);
      taskList.appendChild(taskItem);

      inputBox.value = "";
      saveTasks();
      updateCompleteAllButton();
      updateCounters();
    }
  }

  function markAllAsCompleted() {
    document.querySelectorAll("#task-list li").forEach((taskItem) => {
      const taskSpan = taskItem.querySelector("span");
      const completeButton = taskItem.querySelector(".complete-btn");
      const reopenButton = taskItem.querySelector(".reopen-btn");
      taskSpan.classList.add("completed");
      completeButton.style.display = "none";
      reopenButton.style.display = "inline";
    });
    saveTasks();
    updateCounters();
  }

  function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#task-list li").forEach((taskItem) => {
      const taskText = taskItem.querySelector("span").textContent;
      const isCompleted = taskItem.querySelector("span").classList.contains("completed");
      tasks.push({ text: taskText, completed: isCompleted });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task) => {
      const taskItem = document.createElement("li");
      const taskSpan = document.createElement("span");
      taskSpan.textContent = task.text;
      if (task.completed) {
        taskSpan.classList.add("completed");
      }

      const completeButton = document.createElement("button");
      completeButton.textContent = "Completed";
      completeButton.classList.add("complete-btn");
      completeButton.style.display = task.completed ? "none" : "inline";
      completeButton.addEventListener("click", () => {
        taskSpan.classList.add("completed");
        completeButton.style.display = "none";
        reopenButton.style.display = "inline";
        saveTasks();
        updateCounters();
      });

      const reopenButton = document.createElement("button");
      reopenButton.textContent = "Re-open";
      reopenButton.classList.add("reopen-btn");
      reopenButton.style.display = task.completed ? "inline" : "none";
      reopenButton.addEventListener("click", () => {
        taskSpan.classList.remove("completed");
        reopenButton.style.display = "none";
        completeButton.style.display = "inline";
        saveTasks();
        updateCounters();
      });

      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      editButton.classList.add("edit-btn");
      editButton.addEventListener("click", () => {
        const newTaskText = prompt("Edit your task:", taskSpan.textContent);
        if (newTaskText !== null && newTaskText.trim() !== "") {
          taskSpan.textContent = newTaskText.trim();
          saveTasks();
        }
      });

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.classList.add("delete-btn");
      deleteButton.addEventListener("click", () => {
        taskItem.remove();
        saveTasks();
        updateCompleteAllButton();
        updateCounters();
      });

      taskItem.appendChild(taskSpan);
      taskItem.appendChild(completeButton);
      taskItem.appendChild(reopenButton);
      taskItem.appendChild(editButton);
      taskItem.appendChild(deleteButton);
      taskList.appendChild(taskItem);
    });
    updateCompleteAllButton();
    updateCounters();
  }

  function updateCompleteAllButton() {
    const taskCount = document.querySelectorAll("#task-list li").length;
    if (taskCount >= 2) {
      completeAllContainer.style.display = "block";
    } else {
      completeAllContainer.style.display = "none";
    }
  }

  function updateCounters() {
    const completedTasks = document.querySelectorAll(".completed").length;
    const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = uncompletedTasks;
  }

  // Load tasks from localStorage on page load
  loadTasks();
});
