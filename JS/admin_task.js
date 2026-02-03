requireAdmin();

const tableBody = document.getElementById("tasksTable");

async function loadAllTasks() {
  const tasks = await getData("tasks");
  tableBody.innerHTML = "";

  tasks.forEach(task => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${task.title}</td>
      <td>${task.description}</td>
      <td>${task.userId}</td>
      <td>
        <select onchange="changeStatus(${task.id}, this.value)">
          <option value="pending" ${task.status === "pending" ? "selected" : ""}>Pending</option>
          <option value="in progress" ${task.status === "in progress" ? "selected" : ""}>In progress</option>
          <option value="completed" ${task.status === "completed" ? "selected" : ""}>Completed</option>
        </select>
      </td>
      <td>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </td>`
    ;

    tableBody.appendChild(tr);
  });
}

async function changeStatus(id, newStatus) {
  const task = await getData(`tasks/${id}`);
  task.status = newStatus;

  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });

  loadAllTasks();
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;

  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: "DELETE"
  });

  loadAllTasks();
}

loadAllTasks();