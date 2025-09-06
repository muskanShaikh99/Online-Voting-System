import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5083/api/user/getAllUsers";

const GetAllUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get(API_URL)
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users", err));
  }, []);

  return (
    <div>
      <h2>All Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.id} - {u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default GetAllUsers;
