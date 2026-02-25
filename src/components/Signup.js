import React, { useState } from "react";
import { signup } from "../services/AuthService";

function Signup({ setShowSignup }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      alert("Signup Successful! Please Login.");
      setShowSignup(false);
    } catch (err) {
      alert("Signup Failed");
    }
  };

  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">Signup</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={handleChange}
        />
        <select
          name="role"
          className="form-control mb-3"
          onChange={handleChange}
        >
          <option value="STUDENT">Student</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button className="btn btn-success w-100">Signup</button>
      </form>
    </div>
  );
}

export default Signup;