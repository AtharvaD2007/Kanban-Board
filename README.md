# Kanban Board

A simple and interactive Kanban Board built using React.js.

This project helps users manage tasks using a clean drag-free Kanban workflow with:

- To Do
- Doing
- Done
- Urgent Tasks tracking
- Local storage persistence
- Deadline management

---

## Features

### Task Management
- Add tasks
- Move tasks between columns
- Mark tasks as completed
- Move completed tasks back
- Remove tasks from board

### Deadline System
- Optional deadline while creating tasks
- Detects:
  - Due today tasks
  - Overdue tasks
- Urgent tasks section

### Local Storage
Tasks remain saved even after:
- Refreshing browser
- Closing browser
- Reopening website

### Statistics Dashboard
Displays:
- Total To Do tasks
- Tasks in progress
- Completed tasks

---

## Tech Stack

- React.js
- JavaScript
- CSS3
- LocalStorage API

---

## Folder Structure

```bash
src/
│
├── components/
│   ├── Board.jsx
│   └── UrgentTasks.jsx
│
├── App.jsx
├──
