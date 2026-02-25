import React from "react";

function Sidebar({ setPage }) {

  return (

    <div className="bg-light vh-100 p-3" style={{width: "220px"}}>

      <h5>Menu</h5>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setPage("dashboard")}
      >
        Dashboard
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setPage("profile")}
      >
        Profile
      </button>

      <button
        className="btn btn-outline-primary w-100 mb-2"
        onClick={() => setPage("projects")}
      >
        Projects
      </button>

    </div>

  );

}

export default Sidebar;