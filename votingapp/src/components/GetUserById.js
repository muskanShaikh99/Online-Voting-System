import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5083/api/user";

const GetUserById = () => {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);

  const handleFetch = async () => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      setUser(res.data);
    } catch (err) {
      setUser(null);
      alert("User not found");
    }
  };

  return (
    <div>
      <h2>Get User By ID</h2>
      <input type="text" placeholder="User ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={handleFetch}>Fetch</button>

      {user && (
        <div>
          <h4>User Found:</h4>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
};

export default GetUserById;
