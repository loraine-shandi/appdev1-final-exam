import axios from "axios";

const API_URL = import.meta.env.VITE_APP_API_URL;

export const getTodos = async () => {
  const res = await axios.get(`${API_URL}/todos`);
  return res.data;
};

export const addTodo = async (title) => {
  const res = await axios.post(`${API_URL}/todos`, { title, completed: false });
  return res.data;
};

export const updateTodo = async (todo) => {
  const res = await axios.put(`${API_URL}/todos/${todo.id}`, todo);
  return res.data;
};

export const deleteTodo = async (id) => {
  await axios.delete(`${API_URL}/todos/${id}`);
};
