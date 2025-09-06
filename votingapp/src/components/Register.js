import React, { useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Register.css';
import { Link } from "react-router-dom"; 

const API_URL = "http://localhost:5083/api/user/register";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const [responseMsg, setResponseMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, formData);
      setResponseMsg("Registration successful! User ID: " + response.data.id);
    } catch (error) {
      setResponseMsg(JSON.stringify(error.response.data));
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand" href="/">Voting App</a>
        </div>
      </nav>

      {/* Registration Form */}
      <div className="register-container">
        <div className="register-card">
          <h2>Register</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                className="form-control" 
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                className="form-control" 
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                className="form-control" 
                required 
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Role</label>
              <select 
                name="role" 
                value={formData.role} 
                onChange={handleChange} 
                className="form-select"
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary register-btn">Register</button>
          </form>
          {responseMsg && <p className="mt-3 text-center">{responseMsg}</p>}
        </div>
      </div>
    </div>
  );
};
<p className="mt-3">
  Already have an account? <Link to="/login">Login here</Link>
</p>


export default Register;
