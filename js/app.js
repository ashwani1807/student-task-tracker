import { fetchTasks } from './api.js';

import {
    tasks,
    setTasks,
    addTask,
    deleteTask,
    toggleTask,
    getStatistics
} from './taskManager.js';

import {
    renderTasks,
    renderStatistics,
    showMessage
} from './ui.js';

document.addEventListener('DOMContentLoaded', async () => {

    const taskInput = document.querySelector("#taskInput");
    const addTaskButton = document.querySelector("#addTaskButton");
    const taskList = document.querySelector("#taskList");
    const searchInput = document.querySelector("#searchInput");
    const sortSelect = document.querySelector("#sortSelect");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let currentFilter = "all";

    // Load saved tasks or fetch from API
    const savedTasks = localStorage.getItem("studentTasks");

    const initializeApp = async () => {
        showMessage("Loading tasks...");

        try {
            if (savedTasks) {
                setTasks(JSON.parse(savedTasks));
            } else {
                const fetchedTasks = await fetchTasks();
                setTasks(fetchedTasks);
            }

            updateUI();
            showMessage("Tasks loaded successfully.");

        } catch (error) {
            taskList.textContent = "Unable to load tasks. Please try again.";
            showMessage(error.message);
        }
    };

    // Save tasks in localStorage
    const saveTasks = () => {
        localStorage.setItem("studentTasks", JSON.stringify(tasks));
    };

    // Refresh task list and statistics
    const updateUI = () => {
        renderTasks(
            tasks,
            currentFilter,
            searchInput.value.trim(),
            sortSelect.value
        );

        renderStatistics(getStatistics());
        saveTasks();
    };

    // Add task
    addTaskButton.addEventListener("click", () => {
        const title = taskInput.value.trim();

        if (title === "") {
            showMessage("Please enter a task.");
            return;
        }

        const duplicate = tasks.some(
            (task) => task.title.toLowerCase() === title.toLowerCase()
        );

        if (duplicate) {
            showMessage("This task already exists.");
            return;
        }

        addTask(title);

        taskInput.value = "";
        updateUI();

        showMessage("Task added successfully.");
    });

    // Add task using Enter key
    taskInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            addTaskButton.click();
        }
    });

    // Delete and complete tasks using event delegation
    taskList.addEventListener("click", (event) => {
        const button = event.target.closest('button[data-action="delete"]');

        if (!button) return;

        const id = Number(button.dataset.id);

        deleteTask(id);
        updateUI();

        showMessage("Task deleted successfully.");
    });

    // Handle checkbox changes
    taskList.addEventListener("change", (event) => {
        if (event.target.dataset.action !== "toggle") return;

        const id = Number(event.target.dataset.id);

        toggleTask(id);
        updateUI();

        showMessage("Task status updated.");
    });

    // Filter tasks
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter;

            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            updateUI();
        });
    });

    // Search tasks
    searchInput.addEventListener("input", updateUI);

    // Sort tasks
    sortSelect.addEventListener("change", updateUI);

    // Initialize application
    await initializeApp();

});
