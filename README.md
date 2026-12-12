# Student Task & Progress Tracker

A responsive task management application built using Vanilla JavaScript (ES6+). It allows students to organize tasks, monitor completion progress, and manage their daily activities.

## Features

- Fetch initial tasks using Fetch API.
- Add and delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by status.
- Search tasks by title.
- Sort tasks by date and alphabetically.
- Display task statistics and completion percentage.
- Prevent duplicate task entries.
- Persist tasks using browser localStorage.
- Handle API errors.

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- JSONPlaceholder API
- Browser localStorage

## Project Structure

```text
student-task-tracker/
├── index.html
├── style.css
└── js/
    ├── app.js
    ├── api.js
    ├── taskManager.js
    └── ui.js
```

## API Used

JSONPlaceholder Todos API:

https://jsonplaceholder.typicode.com/todos?_limit=10

## Getting Started

1. Clone the repository.
2. Open the project in Visual Studio Code.
3. Install or enable the Live Server extension.
4. Open `index.html` using Live Server.
5. Start managing your tasks.

## Data Storage

Tasks are stored in browser localStorage. Changes are local to the browser and are not sent back to the JSONPlaceholder API.

## Learning Objectives

This project demonstrates practical use of:

- ES6+ JavaScript syntax
- Arrow functions and destructuring
- Spread and rest operators
- JavaScript modules
- DOM manipulation and event handling
- Promises and async/await
- Fetch API and error handling
