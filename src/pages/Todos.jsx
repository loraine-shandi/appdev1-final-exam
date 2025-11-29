import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { fetchTodos, addNewTodo } from "../features/todos/todosSlice";

import AddTodoForm from "../components/AddTodoForm";
import TodoList from "../components/TodoList";

export default function Todos() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  
  useEffect(() => {
    dispatch(fetchTodos());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch(addNewTodo(title));
    setTitle("");
  };

  return (
    <>
      {/* HEADER from template */}
      <div id="header">
        <div className="flexrow-container">
          <div className="standard-theme theme-selector" />
          <div className="light-theme theme-selector" />
          <div className="darker-theme theme-selector" />
        </div>

        <h1 id="title">
          Just do it.
          <div id="border" />
        </h1>
      </div>

      {/* ADD FORM */}
      <AddTodoForm
        title={title}
        setTitle={setTitle}
        handleSubmit={handleSubmit}
      />

      {/* TODO LIST */}
      <TodoList />
    </>
  );
}
