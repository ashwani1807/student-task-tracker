export const renderTasks = (tasks, filter = "all", search = "", sort = "newest") => {
    const container = document.querySelector("#taskList");

    let filteredTasks = tasks.filter((task) => {
        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    if (sort === "newest") {
        filteredTasks.sort((a, b) => b.id - a.id);
    } else if (sort === "oldest") {
        filteredTasks.sort((a, b) => a.id - b.id);
    } else if (sort === "alphabetical") {
        filteredTasks.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    container.replaceChildren();

    if (filteredTasks.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "No tasks found.";
        container.appendChild(empty);
        return;
    }

    filteredTasks.forEach(({ id, title, completed }) => {
        const card = document.createElement("div");
        card.className = completed ? "task completed" : "task";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed;
        checkbox.dataset.action = "toggle";
        checkbox.dataset.id = id;
        checkbox.setAttribute("aria-label", `Mark ${title} as completed`);

        const taskTitle = document.createElement("span");
        taskTitle.className = "task-title";
        taskTitle.textContent = title;

        const status = document.createElement("span");
        status.className = "task-status";
        status.textContent = completed ? "Completed" : "Pending";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = id;

        card.append(checkbox, taskTitle, status, deleteButton);
        container.appendChild(card);
    });
};

// Render statistics
export const renderStatistics = (stats) => {
    document.querySelector("#totalTasks").textContent = stats.total;
    document.querySelector("#completedTasks").textContent = stats.completed;
    document.querySelector("#pendingTasks").textContent = stats.pending;
    document.querySelector("#progress").textContent = `${stats.percentage}%`;
};

// Display messages
export const showMessage = (message, callback = () => {}) => {
    const messageElement = document.querySelector("#message");
    messageElement.textContent = message;
    callback();
};
