import axios from "axios";

const api = axios.create({
  baseURL:
    "http://10.34.97.136:5000/api",
});

export default api;