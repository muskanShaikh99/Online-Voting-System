import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [polls, setPolls] = useState([]);
  const [title, setTitle] = useState("");

  // Admin name from localStorage
  const adminName = localStorage.getItem("userName") || "Admin";

  // Refs for scrolling
  const createPollRef = useRef(null);
  const usersRef = useRef(null);
  const pollsRef = useRef(null);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("/api/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch polls
  const fetchPolls = async () => {
    try {
      const res = await axios.get("/api/admin/polls");
      setPolls(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchPolls();
  }, []);

  // Toggle user status
  const toggleUserStatus = async (id, isActive) => {
    try {
      await axios.patch(`/api/admin/users/${id}/status`, { isActive });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  // Create poll
  const createPoll = async () => {
    if (!title.trim()) return;
    try {
      await axios.post("/api/admin/polls", { title });
      setTitle("");
      fetchPolls();
    } catch (err) {
      console.error(err);
      alert("Failed to create poll");
    }
  };

  // Scroll to section
  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <nav className="bg-dark text-white vh-100 p-3" style={{ width: "250px" }}>
        <h3 className="text-center">Admin Panel</h3>
        <ul className="nav flex-column mt-4">
          <li className="nav-item mb-2">
            <button
              className="btn btn-dark text-white w-100 text-start"
              onClick={() => scrollToSection(createPollRef)}
            >
              Create Poll
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className="btn btn-dark text-white w-100 text-start"
              onClick={() => scrollToSection(usersRef)}
            >
              Users
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className="btn btn-dark text-white w-100 text-start"
              onClick={() => scrollToSection(pollsRef)}
            >
              Polls
            </button>
          </li>
          <li className="nav-item mt-auto">
            <button
              className="btn btn-dark text-white w-100 text-start"
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>

      {/* Main content */}
      <div className="flex-grow-1">
        {/* Top Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
          <div className="container-fluid">
            <span className="navbar-brand">
              Welcome to Admin Dashboard, {adminName}!
            </span>
          </div>
        </nav>

        {/* Page Content */}
        <div className="container-fluid p-4">

          {/* Create Poll Section */}
          <div ref={createPollRef} className="card mb-4">
            <div className="card-header">Create Poll</div>
            <div className="card-body d-flex">
              <input
                type="text"
                className="form-control me-2"
                placeholder="Poll Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <button className="btn btn-primary" onClick={createPoll}>
                Create
              </button>
            </div>
          </div>

          {/* Users Section */}
          <div ref={usersRef} className="card mb-4">
            <div className="card-header">Users</div>
            <div className="card-body">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.isActive ? "Active" : "Inactive"}</td>
                      <td>
                        <button
                          className={`btn btn-sm ${u.isActive ? "btn-danger" : "btn-success"}`}
                          onClick={() => toggleUserStatus(u.id, !u.isActive)}
                        >
                          {u.isActive ? "Deactivate" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Polls Section */}
          <div ref={pollsRef} className="card mb-4">
            <div className="card-header">Polls</div>
            <div className="card-body">
              <ul className="list-group">
                {polls.map(p => (
                  <li key={p.id} className="list-group-item">
                    {p.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
