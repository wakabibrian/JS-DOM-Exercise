const addBtnEl = document.getElementById("add-btn");
const taskInputEl = document.getElementById("new-task");
const taskListEl = document.getElementById("task-items");
const emptyStateEl = document.querySelector(".empty-state");

const taskDateEl = document.getElementById("task-date");
const taskTimeEl = document.getElementById("task-time");

const completedDetailsEl = document.querySelector(".completed-details");
const currentDateEl = document.querySelector(".date-details");

const filterBtns = document.querySelectorAll(".filter-btn");

// Display today's date
function displayTodayDate() {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  currentDateEl.textContent = formattedDate;
}

displayTodayDate();

// Get tasks from local storage
function getTasksFromLocalStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Save tasks to local storage
function saveTasksToLocalStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Only activate Javascript after html has fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Set current date and time by default
  setCurrentDateTime();

  // Load saved tasks from local storage
  loadTasks();

  // Set current date and time
  function setCurrentDateTime() {
    const now = new Date();

    // Format date => YYYY-MM-DD
    const currentDate = now.toISOString().split("T")[0];

    // Format time => HH:MM
    const currentTime = now.toTimeString().slice(0, 5);

    taskDateEl.value = currentDate;
    taskTimeEl.value = currentTime;
  }

  // Funtion changing the display style empty state if there are no lists added
  function toggleEmptyState() {
    emptyStateEl.style.display =
      taskListEl.children.length === 0 ? "block" : "none";
  }

  // Function notifying the user that input is empty
  function animateInputError() {
    taskInputEl.style.borderColor = "var(--danger)";

    setTimeout(() => {
      taskInputEl.style.borderColor = "var(--card-border)";
    }, 1000);
  }

  // Update completed task counter
  function updateCompletedTasks() {
    const allCheckboxes = document.querySelectorAll(".checkbox");

    const completedTasks =
      document.querySelectorAll(".checkbox:checked").length;

    completedDetailsEl.textContent = `Tasks: ${completedTasks}/${allCheckboxes.length}`;
  }

  // Format date and time
  function formatTaskDate(dateValue, timeValue) {
    if (!dateValue) return "No date selected";

    const date = new Date(dateValue);

    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    return timeValue ? `${formattedDate} at ${timeValue}` : formattedDate;
  }

  function filterTasks(filterValue) {
    const allTasks = document.querySelectorAll(".task");

    allTasks.forEach((task) => {
      const checkbox = task.querySelector(".checkbox");

      switch (filterValue) {
        case "all":
          task.style.display = "flex";
          break;

        case "active":
          task.style.display = checkbox.checked ? "none" : "flex";
          break;

        case "completed":
          task.style.display = checkbox.checked ? "flex" : "none";
          break;
      }
    });
  }

  // Create task element
  function createTaskElement(taskObj) {
    // Create li element
    const taskItemEl = document.createElement("li");

    taskItemEl.classList.add("task");

    taskItemEl.innerHTML = `
      <input 
        type="checkbox" 
        class="checkbox"
        ${taskObj.completed ? "checked" : ""}
      />

      <div class="task-content ${taskObj.completed ? "completed" : ""}">
        <p>${taskObj.text}</p>

        <div class="task-date">
          <i class="fas fa-calendar-alt"></i>
          <span>${taskObj.date}</span>
        </div>
      </div>

      <i 
        class="fa fa-pen-to-square edit-btn"
        style="
          opacity:${taskObj.completed ? "0.5" : "1"};
          pointer-events:${taskObj.completed ? "none" : "auto"};
        "
      ></i>

      <i class="fa fa-trash del-btn"></i>
    `;

    // Add task to list
    taskListEl.appendChild(taskItemEl);

    toggleEmptyState();
    updateCompletedTasks();

    // Delete added task with delete button
    const delBtn = taskItemEl.querySelector(".del-btn");

    delBtn.addEventListener("click", () => {
      taskItemEl.remove();

      // Remove task from local storage
      let tasks = getTasksFromLocalStorage();

      tasks = tasks.filter((task) => task.id !== taskObj.id);

      saveTasksToLocalStorage(tasks);

      toggleEmptyState();
      updateCompletedTasks();
    });

    // Edit added task with edit button
    const checkbox = taskItemEl.querySelector(".checkbox");
    const editBtn = taskItemEl.querySelector(".edit-btn");
    const taskContent = taskItemEl.querySelector(".task-content");

    // Complete task
    checkbox.addEventListener("change", () => {
      const isChecked = checkbox.checked;

      taskContent.classList.toggle("completed");

      editBtn.style.opacity = isChecked ? "0.5" : "1";
      editBtn.style.pointerEvents = isChecked ? "none" : "auto";

      // Update local storage
      let tasks = getTasksFromLocalStorage();

      tasks = tasks.map((task) => {
        if (task.id === taskObj.id) {
          task.completed = isChecked;
        }

        return task;
      });

      saveTasksToLocalStorage(tasks);

      updateCompletedTasks();

      // Maintain active filter
      const activeFilterBtn = document.querySelector(".filter-btn.active");

      filterTasks(activeFilterBtn.dataset.filter);
    });

    // Edit task
    editBtn.addEventListener("click", () => {
      if (!checkbox.checked) {
        taskInputEl.value = taskObj.text;

        taskInputEl.focus();

        taskItemEl.remove();

        // Remove old task from local storage
        let tasks = getTasksFromLocalStorage();

        tasks = tasks.filter((task) => task.id !== taskObj.id);

        saveTasksToLocalStorage(tasks);

        toggleEmptyState();
        updateCompletedTasks();
      }
    });
  }

  // Load tasks from local storage
  function loadTasks() {
    const tasks = getTasksFromLocalStorage();

    tasks.forEach((task) => {
      createTaskElement(task);
    });

    toggleEmptyState();
    updateCompletedTasks();
  }

  // Add tasklist function
  function addTask() {
    const taskInputValue = taskInputEl.value.trim();
    const taskDateValue = taskDateEl.value;
    const taskTimeValue = taskTimeEl.value;

    // Validate input
    if (taskInputValue === "") {
      animateInputError();
      return;
    }

    const formattedTaskDate = formatTaskDate(taskDateValue, taskTimeValue);

    // Task object
    const taskObj = {
      id: Date.now(),
      text: taskInputValue,
      date: formattedTaskDate,
      completed: false,
    };

    // Save task to local storage
    const tasks = getTasksFromLocalStorage();

    tasks.push(taskObj);

    saveTasksToLocalStorage(tasks);

    // Create task in UI
    createTaskElement(taskObj);

    // Clear task input
    taskInputEl.value = "";

    // Reset date and time to current values
    setCurrentDateTime();

    // Maintain active filter
    const activeFilterBtn = document.querySelector(".filter-btn.active");

    filterTasks(activeFilterBtn.dataset.filter);
  }

  // Toggle active button styles
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((button) => {
        button.classList.remove("active");
      });

      // Add active class to clicked button
      btn.classList.add("active");

      // Get filter value
      const filterValue = btn.dataset.filter;

      // Filter tasks
      filterTasks(filterValue);
    });
  });

  // Add task button
  addBtnEl.addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
  });

  // Add task with Enter key
  taskInputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });
});
