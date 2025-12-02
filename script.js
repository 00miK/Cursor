const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    

    const task = document.createElement("div");
    task.className = "task";
    task.innerHTML = `
        <span>${text}</span>
        <div>
            <button class="btn didBtn">Done</button>
            <button class="btn removeBtn">Remove</button>
        </div>
    `;

    task.querySelector(".didBtn").onclick = () => {
        task.classList.toggle("done");
    };

    task.querySelector(".removeBtn").onclick = () => {
        task.remove();
    };

    taskList.appendChild(task);
    input.value = "";
});
