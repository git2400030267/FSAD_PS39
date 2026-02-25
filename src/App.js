import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";



function App() {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <div className="container mt-5 text-center">
        <h1 className="mb-4">
          🎓 Welcome to Student Portfolio Management System
        </h1>

        <div className="mb-4">
          <button
            className="btn btn-primary me-3"
            onClick={() => setShowSignup(false)}
          >
            Login
          </button>
          <button
            className="btn btn-success"
            onClick={() => setShowSignup(true)}
          >
            Signup
          </button>
        </div>

        {showSignup ? (
          <Signup setShowSignup={setShowSignup} />
        ) : (
          <Login setUser={setUser} />
        )}
      </div>
    );
  }

  if (user.role === "ADMIN") {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  return <StudentDashboard user={user} onLogout={handleLogout} />;
}

export default App;