export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const options = { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    return d.toLocaleString('en-US', options);
  };

  return (
    <li className={`task-item ${task.completed ? 'task-completed' : ''}`}>
      <div className="task-item-content">
        <button
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          title={task.completed ? 'Mark as pending' : 'Mark as completed'}
        >
          {task.completed ? '✅' : '⬜'}
        </button>
        <div className="task-text-wrapper">
          <span className="task-text">{task.text}</span>
          <span className="task-date">{formatDate(task.createdAt)}</span>
        </div>
      </div>
      <div className="task-item-actions">
        <button className="btn btn-edit" onClick={() => onEdit(task)} title="Edit task">
          ✏️
        </button>
        <button className="btn btn-delete" onClick={() => onDelete(task.id)} title="Delete task">
          🗑️
        </button>
      </div>
    </li>
  );
}
