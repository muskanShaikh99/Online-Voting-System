import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import UserPage from "./components/UserPage";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">Voting App</Link>
            <div>
              <Link className="btn btn-outline-light me-2" to="/register">Register</Link>
              <Link className="btn btn-outline-light" to="/login">Login</Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Login />} />


{/* User route */}
<Route
  path="/user"
  element={
    localStorage.getItem("userRole") === "USER" &&
    localStorage.getItem("jwtToken")
      ? <UserPage />
      : <Navigate to="/login" />
  }
/>
{/* Admin Route */}


<Route
            path="/admin"
            element={
              localStorage.getItem("userRole") === "ADMIN" &&
              localStorage.getItem("jwtToken")
                ? <AdminDashboard/>
                : <Navigate to="/login" />
            }
          />


          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
