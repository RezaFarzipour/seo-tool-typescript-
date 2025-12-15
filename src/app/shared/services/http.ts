import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const baseURL = API_URL || "https://metallugy.runflare.run/api/v1/";

const app = axios.create({
  baseURL,
  withCredentials: true,
});

const http = {
  get: app.get,
  post: app.post,
  delete: app.delete,
  put: app.put,
  patch: app.patch,
};

export default http;
