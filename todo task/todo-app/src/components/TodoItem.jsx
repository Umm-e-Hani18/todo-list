import { useState } from "react";

export default function TodoItem({ todo, onDelete, onToggle, onEdit, onSave }) {
  const [text, setText] = useState(todo.text);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(todo.id);
    }
  };

  const handleEdit = () => {
    if (window.confirm("Do you want to edit this task?")) {
      onEdit(todo.id);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      {todo.isEditing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <div className="todo-actions">
            <button onClick={() => onSave(todo.id, text)}>💾</button>
          </div>
        </>
      ) : (
        <>
          <span onClick={() => onToggle(todo.id)}>{todo.text}</span>
          <div className="todo-actions">
            <button onClick={handleEdit}>✏️</button>
            <button onClick={handleDelete}>🗑️</button>
          </div>
        </>
      )}
    </div>
  );
}