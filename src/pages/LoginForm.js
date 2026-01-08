import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Call backend API
      const res = await axios.post("http://localhost:5000/api/login", {
        username,
        password,
      });

      // Successful login: res.data = { id, username, role }
      login(res.data.username, password, res.data.role);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form loginForm">
      <h2>Login</h2>

      <input
        placeholder="Username or Email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="btn" type="submit">
        Login
      </button>

      {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}
    </form>
  );
}

export default LoginForm;
