import React from "react";
import AuthService from "../services/AuthService";

function Navbar() {

  const user = AuthService.getCurrentUser();

  const handleLogout = () => {

    AuthService.logout();
    window.location.reload();

  };

  return (

    <nav className="navbar navbar-dark bg-dark px-3">

      <span className="navbar-brand">
        🎓 Student Portfolio Management System
      </span>

      <div className="text-white">

        Welcome, {user?.name} ({user?.role})

        <button
          className="btn btn-danger btn-sm ms-3"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>

  );

}

export default Navbar;