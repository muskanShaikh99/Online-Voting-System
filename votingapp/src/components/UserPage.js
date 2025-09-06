// src/components/UserPage.js
import React, { useState } from "react";
import UserDetails from "./UserDetails";
import UpdateUser from "./UpdateUser";
import DeleteUser from "./DeleteUser";
import GetAllUsers from "./GetAllUsers";
import GetUserById from "./GetUserById";

const UserPage = () => {
  const [activeTab, setActiveTab] = useState("details");

  const renderContent = () => {
    switch (activeTab) {
      case "details":
        return <UserDetails />;
      case "update":
        return <UpdateUser />;
      case "delete":
        return <DeleteUser />;
      case "allUsers":
        return <GetAllUsers />;
      case "byId":
        return <GetUserById />;
      default:
        return <UserDetails />;
    }
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h4 className="mb-4">Welcome, {localStorage.getItem("userName")}</h4>
        <ul className="nav flex-column">
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setActiveTab("details")}>
              User Details
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setActiveTab("update")}>
              Update User
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setActiveTab("delete")}>
              Delete User
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setActiveTab("allUsers")}>
              Get All Users
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setActiveTab("byId")}>
              Get User By ID
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default UserPage;
