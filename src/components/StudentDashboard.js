import React, { useEffect, useState } from "react";
import ProjectService from "../services/ProjectService";

const StudentDashboard = () => {

  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("In Progress");

  // get logged in user safely
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Student",
    email: ""
  };

  // load projects on page load
  useEffect(() => {

    fetchProjects();

  }, []);

  const fetchProjects = async () => {

    try {

      const res = await ProjectService.getAllProjects();

      // filter only this student's projects
      const myProjects = res.data.filter(
        (p) => p.studentName === user.name
      );

      setProjects(myProjects);

    } catch (error) {

      console.log(error);

    }

  };

  // upload project
  const uploadProject = async () => {

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    const project = {

      title: title,
      description: description,
      studentName: user.name,
      status: status

    };

    try {

      await ProjectService.addProject(project);

      alert("Project uploaded successfully");

      setTitle("");
      setDescription("");

      fetchProjects();

    } catch (error) {

      alert("Upload failed");

    }

  };

  // logout
  const logout = () => {

    localStorage.removeItem("user");

    window.location.href = "/login";

  };

  return (

    <div className="container mt-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          🎓 Student Dashboard
        </h2>

        <div>

          Welcome, <b>{user.name}</b>

          <button
            className="btn btn-danger ms-3"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

      {/* TOTAL PROJECT COUNT */}
      <div className="alert alert-info">

        Total Projects Uploaded: <b>{projects.length}</b>

      </div>

      {/* UPLOAD FORM */}
      <div className="card mb-4">

        <div className="card-header">

          Upload New Project

        </div>

        <div className="card-body">

          <input
            className="form-control mb-2"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="form-control mb-2"
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="form-control mb-2"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >

            <option>In Progress</option>
            <option>Completed</option>

          </select>

          <button
            className="btn btn-success"
            onClick={uploadProject}
          >
            Upload Project
          </button>

        </div>

      </div>

      {/* PROJECT LIST */}
      <div className="card">

        <div className="card-header">

          My Projects

        </div>

        <div className="card-body">

          <table className="table table-bordered">

            <thead>

              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {projects.length === 0 ? (

                <tr>
                  <td colSpan="4" className="text-center">
                    No projects uploaded yet
                  </td>
                </tr>

              ) : (

                projects.map((project) => (

                  <tr key={project.id}>

                    <td>{project.id}</td>
                    <td>{project.title}</td>
                    <td>{project.description}</td>
                    <td>{project.status}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

};

export default StudentDashboard;