import axios from "axios";

const API_URL = "http://localhost:8081/auth";

export const login = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

export const signup = (data) => {
  return axios.post(`${API_URL}/signup`, data);
};