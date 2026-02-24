import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  // ADD TASK
  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: input, completed: false, isEditing: false },
    ]);
    setInput("");
  };

  // DELETE TASK
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // TOGGLE COMPLETE
  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // EDIT MODE
  const editTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, isEditing: true } : t))
    );
  };

  // SAVE EDIT
  const saveTodo = (id, newText) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t
      )
    );
  };

  // FILTERED TODOS
  const filteredTodos = todos.filter((t) => {
    if (filter === "all") return true;
    if (filter === "completed") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  // DELETE COMPLETED
  const deleteCompleted = () => {
    if (window.confirm("Delete all completed tasks?")) {
      setTodos(todos.filter((t) => !t.completed));
    }
  };

  // DELETE ALL
  const deleteAll = () => {
    if (window.confirm("Delete all tasks?")) {
      setTodos([]);
    }
  };

  return (
    <div className="todo-container">
      {/* TITLE */}
      <h1>Todo List</h1>

      {/* INPUT */}
      <div className="todo-input">
        <input
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTodo}>+</button>
      </div>

      {/* FILTER BUTTONS */}
      <div className="filter-buttons">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* TODO LIST */}
      <div className="todo-list">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onSave={saveTodo}
          />
        ))}
      </div>

      {/* FOOTER ACTIONS */}
      <div className="footer-buttons">
        <button onClick={deleteCompleted}>Delete Completed</button>
        <button onClick={deleteAll}>Delete All</button>
      </div>
    </div>
  );
}