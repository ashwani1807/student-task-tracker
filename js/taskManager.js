export let tasks = [];

// Initialize tasks
export const setTasks = (initialTasks) => {
    tasks = initialTasks;
};

// Add a new task
export const addTask = (title) => {
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks = [...tasks, newTask];
};

// Delete a task
export const deleteTask = (id) => {
    tasks = tasks.filter((task) => task.id !== id);
};

// Toggle task completion
export const toggleTask = (id) => {
    tasks = tasks.map((task) =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );
};

// Get task details using destructuring
export const getTaskDetails = ({ id, title, completed }) => {
    return `${id}: ${title} - ${completed}`;
};

// Count tasks using rest parameters
export const countTasks = (...taskArrays) => {
    return taskArrays.reduce(
        (total, arr) => total + arr.length, 0
    );
};

// Calculate statistics
export const getStatistics = () => {
    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    const pending = tasks.filter(
        (task) => !task.completed
    ).length;

    const total = tasks.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return {
        total,
        completed,
        pending,
        percentage
    };
};
