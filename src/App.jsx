import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Footer from './components/Footer';

function loadTasks() {
  try {
    const saved = localStorage.getItem('todo-app-tasks');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem('todo-app-tasks', JSON.stringify(tasks));
}

let nextId = Date.now();

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (text) => {
    const task = {
      id: nextId++,
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  };

  const updateTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
    setEditingTask(null);
  };

  const startEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to delete ALL tasks?')) {
      setTasks([]);
      setEditingTask(null);
    }
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <TaskForm
          onAdd={addTask}
          editingTask={editingTask}
          onUpdate={updateTask}
          onCancelEdit={cancelEdit}
        />
        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={startEdit}
          onClearAll={clearAll}
        />
      </main>
      <Footer total={total} completed={completed} pending={pending} />
    </div>
  );
}
