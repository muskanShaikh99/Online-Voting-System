import React from "react";

const UserDetails = () => {
  return (
    <div>
      <h2>User Details Page</h2>
      <p>Name: {localStorage.getItem("userName")}</p>
      <p>Role: {localStorage.getItem("userRole")}</p>
    </div>
  );
};

export default UserDetails;
