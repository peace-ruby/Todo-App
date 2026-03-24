import { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const handleAdd = () => {
    if (task.trim() !== "") {
      const newTodo = {
        text: task,
        completed: false,
        createdAt: new Date()
      };

      setTodos([...todos, newTodo]);
      setTask("");
    }
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setTodos(todos.filter((_, i) => i !== index));
    }
  };

  const handleToggle = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditText(todos[index].text);
  };

  const handleSave = (index) => {
    if (editText.trim() !== "") {
      setTodos(
        todos.map((todo, i) =>
          i === index ? { ...todo, text: editText } : todo
        )
      );
    }

    setEditingIndex(null);
    setEditText("");
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setEditText("");
  };

  return (
    <div className="todo-container">
      <h1>My Todo List</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Enter a new task..."
        />

        <button onClick={handleAdd}>Add Task</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li
            key={index}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(index)}
            />

            {editingIndex === index ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="edit-input"
              />
            ) : (
              <div className="todo-content">
                <span>{todo.text}</span>
                <small className="timestamp">
                  {todo.createdAt.toLocaleString()}
                </small>
              </div>
            )}

            <div className="button-group">
              {editingIndex === index ? (
                <>
                  <button onClick={() => handleSave(index)}>Save</button>
                  <button onClick={handleCancel}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;