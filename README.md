# 📋 To-Do List — React App

A clean, responsive To-Do List application built with **React 18 + Vite**. Features full CRUD operations, task completion tracking, localStorage persistence, and a bold **cartoon brutalist** design.

![Tech Stack](https://img.shields.io/badge/React-18-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite) ![CSS](https://img.shields.io/badge/CSS-Cartoon%20Brutalist-ffd700)

---

## ✨ Features

- **Add tasks** with creation date & time timestamps
- **Edit tasks** inline — click the pencil icon, update, and save
- **Delete individual tasks** or **clear all** at once (with confirmation)
- **Mark as completed** — toggle between pending and done states
- **Grouped views** — pending and completed tasks displayed in separate sections
- **Live stats** — footer shows total, completed, and pending task counts
- **Empty state** — friendly message when no tasks exist
- **localStorage persistence** — your tasks survive page refreshes and browser restarts
- **Responsive design** — works on desktop, tablet, and mobile
- **Cartoon brutalist styling** — bold outlines, flat solid colors, chunky drop shadows

---

## 🚀 Live Demo

```
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Core state management
├── index.css             # Global styles (cartoon brutalist)
└── components/
    ├── Header.jsx        # App title and subtitle
    ├── TaskForm.jsx      # Add & edit task input
    ├── TaskItem.jsx      # Individual task row
    ├── TaskList.jsx      # Grouped task lists + empty state + clear all
    └── Footer.jsx        # Total / Completed / Pending stats
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI library |
| **Vite 6** | Build tool & dev server |
| **CSS3** | Styling (custom, no frameworks) |
| **localStorage** | Client-side persistence |

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
# Clone the repo
git clone https://github.com/your-username/todo-list-react.git
cd todo-list-react

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## 🎨 Design

This app uses a **cartoon brutalist** design language:
- Bold black borders and chunky drop shadows
- Flat solid colors (no gradients)
- Large, expressive typography
- Playful emoji icons
- High contrast for readability

---

## 📝 License

MIT — feel free to use, modify, and share.
