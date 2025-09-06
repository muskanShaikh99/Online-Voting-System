import React, { useState } from "react";
import axios from "axios";

const CreatePoll = ({ fetchPolls }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

    const createdById = localStorage.getItem("userId");


  const handleCreatePoll = async () => {
    if (!title.trim()) return;

    const pollData = {
      Title: title,
      Description: description,
      CreatedById: parseInt(createdById),
      StartDate: startDate,
      EndDate: endDate
    };

    try {
      await axios.post("/api/admin/polls", pollData);
      setTitle("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      fetchPolls();
    } catch (err) {
      console.error(err);
      alert("Failed to create poll");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-header">Create Poll</div>
      <div className="card-body">
        <div className="mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Poll Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="mb-2">
          <textarea
            className="form-control"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="mb-2 d-flex">
          <input
            type="date"
            className="form-control me-2"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={handleCreatePoll}>
          Create Poll
        </button>
      </div>
    </div>
  );
};

export default CreatePoll;
