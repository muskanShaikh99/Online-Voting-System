import React from "react";
import axios from "axios";

const UserList = ({ users, fetchUsers }) => {

  const toggleUserStatus = async (id, isActive) => {
    try {
      await axios.patch(`/api/admin/${id}/status`, isActive);
      fetchUsers(); // refresh list
    } catch (err) {
      console.error(err);
      alert("Error updating status");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">Users</div>
      <div className="card-body">
        <table className="table table-striped">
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
  );
};

export default UserList;
