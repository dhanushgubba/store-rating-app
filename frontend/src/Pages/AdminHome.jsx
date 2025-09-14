import React from 'react';
export default function AdminHome() {
  return (
    <div className="adminhome-container">
      <h1>Admin Home Page</h1>
      <p>Welcome to the Admin Dashboard!</p>
      <div className="adminhome-card">
        <h2>Add Users</h2>
        <p>Add users to the system.</p>
        <button className="adminhome-button">Add User</button>
      </div>
      <div className="adminhome-card">
        <h2>Manage Stores</h2>
        <p>Add, edit, or remove stores from the system.</p>
        <button className="adminhome-button">Manage Stores</button>
      </div>
      <div className="adminhome-card">
        <h2>View Reports</h2>
        <p>View sales and user activity reports.</p>
        <button className="adminhome-button">View Reports</button>
      </div>
    </div>
  );
}
