import axios from "axios";

const API = "http://localhost:8081/projects";

const ProjectService = {

  addProject: (project) => {
    return axios.post(API + "/add", project);
  },

  getStudentProjects: (name) => {
    return axios.get(API + "/student/" + name);
  },

  getAllProjects: () => {
    return axios.get(API + "/all");
  },

  updateProject: (id, project) => {
    return axios.put(API + "/update/" + id, project);
  }

};

export default ProjectService;