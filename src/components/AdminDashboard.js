import React from "react";

function AdminDashboard({ user, onLogout }) {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">
          🎓 Admin Dashboard
        </span>
        <div>
          Welcome, {user.name}
          <button className="btn btn-danger ms-3" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">
        <h3>Manage Student Portfolios</h3>
        <p>Here admin can review, manage and provide feedback.</p>
      </div>
    </div>
  );
}

export default AdminDashboard;