function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = task;
    span.className = "task-text";

    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed");
    });

    let actions = document.createElement("div");
    actions.className = "actions";

    let upButton = document.createElement("button");
    upButton.textContent = "↑";
    upButton.className = "move";
    upButton.onclick = function() {
        let previous = li.previousElementSibling;
        if (previous) {
            li.parentNode.insertBefore(li, previous);
        }
    };

    let downButton = document.createElement("button");
    downButton.textContent = "↓";
    downButton.className = "move";
    downButton.onclick = function() {
        let next = li.nextElementSibling;
        if (next) {
            li.parentNode.insertBefore(next, li);
        }
    };

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.onclick = function() {
        li.remove();
    };

    actions.appendChild(upButton);
    actions.appendChild(downButton);
    actions.appendChild(deleteButton);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(actions);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}