const API = "http://localhost:5000/tasks";

async function addTask() {
    const task = document.getElementById("taskInput").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task })
    });

    loadTasks();
}

async function loadTasks() {
    const res = await fetch(API);
    const data = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    data.forEach(task => {
        const li = document.createElement("li");
        li.innerText = task.title;
        list.appendChild(li);
    });
}

loadTasks();