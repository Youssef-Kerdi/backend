import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/signup", form);
      setSuccess(res.data.msg);
      setError("");
      setForm({ name: "", email: "", password: "" });

      // Optionally redirect to login page after signup
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.msg || "Signup failed");
      setSuccess("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form loginForm">
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Full Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        placeholder="Password"
        name="password"
        value={form.password}
        onChange={handleChange}
        required
      />

      <button className="btn" type="submit">Signup</button>

      {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: "8px" }}>{success}</p>}
    </form>
  );
}

export default SignupForm;
