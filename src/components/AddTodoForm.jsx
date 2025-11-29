import { useState } from "react";

export default function AddTodoForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    onAdd(title);
    setTitle("");
  };

  return (
    <div id="form">
      <form onSubmit={handleSubmit}>
        <input
          className="todo-input"
          type="text"
          placeholder="Add a task."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="todo-btn" type="submit">
          I Got This!
        </button>
      </form>
    </div>
  );
}
