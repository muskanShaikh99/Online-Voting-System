import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5083/api/user";

const DeleteUser = () => {
  const [id, setId] = useState("");
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setMessage("User deleted successfully!");
    } catch (err) {
      setMessage("Error deleting user.");
    }
  };

  return (
    <div>
      <h2>Delete User</h2>
      <input type="text" placeholder="User ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={handleDelete}>Delete</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default DeleteUser;
