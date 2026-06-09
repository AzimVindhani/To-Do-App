import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete, onEdit, onClearAll }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📭</span>
        <p>No tasks yet! Add one above to get started.</p>
      </div>
    );
  }

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <section className="task-list-section">
      {pendingTasks.length > 0 && (
        <div className="task-group">
          <h2 className="task-group-title">🟡 Pending ({pendingTasks.length})</h2>
          <ul className="task-list">
            {pendingTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </ul>
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="task-group">
          <h2 className="task-group-title">✅ Completed ({completedTasks.length})</h2>
          <ul className="task-list">
            {completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </ul>
        </div>
      )}

      {tasks.length > 0 && (
        <button className="btn btn-clear-all" onClick={onClearAll}>
          🧹 Clear All Tasks
        </button>
      )}
    </section>
  );
}
