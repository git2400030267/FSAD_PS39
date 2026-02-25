import React, { useState } from "react";
import { login } from "../services/AuthService";

function Login({ setUser }) {

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "STUDENT"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await login({
        email: form.email,
        password: form.password
      });

      const user = res.data;

      if(user.role !== form.role){
        alert("Role mismatch!");
        return;
      }

      setUser(user);

    } catch (error) {
      alert("Login failed");
    }
  };

  return (

    <div className="card p-4 shadow" style={{maxWidth:"400px",margin:"auto"}}>

      <h3 className="mb-3 text-center">Login</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="form-control mb-3"
          onChange={handleChange}
          required
        />

        <select
          name="role"
          className="form-control mb-3"
          onChange={handleChange}
        >
          <option value="STUDENT">Student</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button className="btn btn-primary w-100">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;