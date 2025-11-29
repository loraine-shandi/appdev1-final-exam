import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  
  const API_URL = import.meta.env.VITE_APP_API_URL;
  const SECRET_PASSWORD = import.meta.env.VITE_APP_SECRET_PASSWORD;

  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Load first 3 users
  useEffect(() => {
    axios
      .get(`${API_URL}/users?_limit=3`)
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = users.find(u => u.username === username);

    if (!foundUser) {
      alert("Username not found.");
      return;
    }

    if (password !== SECRET_PASSWORD) {
      alert("Incorrect password.");
      return;
    }

    // Successful login
    navigate("/todos");
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <div>
          <label>Username:</label>
          <input 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label>Password:</label>
          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button>Login</button>
      </form>
    </div>
  );
}
