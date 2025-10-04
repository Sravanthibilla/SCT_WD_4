const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskTime = document.getElementById('taskTime');
const taskList = document.getElementById('taskList');

// Saved tasks
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render tasks
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.classList.toggle('completed', task.completed);
    // Task details section
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'task-details';
    // Editable fields
    if (task.editing) {
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.value = task.title;
      detailsDiv.appendChild(editInput);

      const editDate = document.createElement('input');
      editDate.type = 'datetime-local';
      editDate.value = task.datetime;
      detailsDiv.appendChild(editDate);

      // Save button
      const saveBtn = document.createElement('button');
      saveBtn.textContent = 'Save';
      saveBtn.className = 'edit';
      saveBtn.onclick = () => {
        task.title = editInput.value.trim();
        task.datetime = editDate.value;
        task.editing = false;
        saveTasks();
        renderTasks();
      };
      detailsDiv.appendChild(saveBtn);
    } else {
      const titleSpan = document.createElement('span');
      titleSpan.textContent = task.title;
      detailsDiv.appendChild(titleSpan);

      const timeSpan = document.createElement('span');
      timeSpan.textContent = task.datetime
        ? 'Due: ' + new Date(task.datetime).toLocaleString()
        : '';
      detailsDiv.appendChild(timeSpan);
    }

    li.appendChild(detailsDiv);

    // Action buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    // Complete
    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
    completeBtn.className = 'complete';
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };
    actionsDiv.appendChild(completeBtn);

    // Edit
    if (!task.editing) {
      const editBtn = document.createElement('button');
      editBtn.textContent = 'Edit';
      editBtn.className = 'edit';
      editBtn.onclick = () => {
        task.editing = true;
        renderTasks();
      };
      actionsDiv.appendChild(editBtn);
    }

    // Delete
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => {
      tasks.splice(idx, 1);
      saveTasks();
      renderTasks();
    };
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(actionsDiv);

    taskList.appendChild(li);
  });
}

// Save tasks to storage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add task event
taskForm.onsubmit = (e) => {
  e.preventDefault();
  const title = taskTitle.value.trim();
  const datetime = taskTime.value;
  if (!title || !datetime) {
    alert('Please fill in both fields');
    return;
  }
  tasks.push({
    title,
    datetime,
    completed: false,
    editing: false
  });
  saveTasks();
  taskForm.reset();
  renderTasks();
};

// Initial render
renderTasks();
