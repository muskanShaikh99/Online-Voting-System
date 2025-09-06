import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:5083/api/user/login";

const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(API_URL, loginData);
    const user = response.data;

    // Normalize role to uppercase for consistency
    const role = user.role.toUpperCase(); // "Admin" -> "ADMIN"

    // Save in localStorage
    localStorage.setItem("userRole", role);
    localStorage.setItem("userName", user.name);
    localStorage.setItem("userId", user.id);
    localStorage.setItem("userEmail", user.email);
    localStorage.setItem("jwtToken", user.token);

    console.log("Role:", role, "JWT:", user.token);

    // Redirect based on role
    if (role === "ADMIN") navigate("/admin");
    else if (role === "USER") navigate("/user");
    else setMessage("Invalid role");
  } catch (error) {
    console.error(error);
    setMessage("Invalid credentials");
  }
};



  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="card-title text-center mb-3">Login</h3>

        {message && <div className="alert alert-danger">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
