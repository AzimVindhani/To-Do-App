import { useState, useRef, useEffect } from 'react';

export default function TaskForm({ onAdd, editingTask, onUpdate, onCancelEdit }) {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (editingTask) {
      setText(editingTask.text);
      inputRef.current?.focus();
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    if (editingTask) {
      onUpdate(editingTask.id, trimmed);
    } else {
      onAdd(trimmed);
    }
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && editingTask) {
      onCancelEdit();
      setText('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="task-input"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={200}
      />
      <div className="task-form-buttons">
        <button type="submit" className="btn btn-add" disabled={!text.trim()}>
          {editingTask ? '✏️ Update' : '➕ Add Task'}
        </button>
        {editingTask && (
          <button type="button" className="btn btn-cancel" onClick={() => { onCancelEdit(); setText(''); }}>
            ❌ Cancel
          </button>
        )}
      </div>
    </form>
  );
}
