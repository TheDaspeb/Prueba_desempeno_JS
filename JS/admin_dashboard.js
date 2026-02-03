requereAdmin();

const totalEl = document.getElementById('totalTasks');
const pendingEl = document.getElementById('pendingTasks');
const completeEl = document.getElementById('completedTasks');

async function loadMetrics() {
    const tasks = await getData ("tasks");

    totalEl.textContent = tasks.length;
    pendingEl.textContent = tasks.filter(t => t.status === "pending").length;
    completeEl.textContent = tasks.filter(t => t.status === "completed").length;
}

loadMetrics();