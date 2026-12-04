import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
export const API_BASE_URL = (configuredApiUrl || "http://localhost:5000").replace(/\/+$/, "");
export const api = axios.create({ baseURL: API_BASE_URL });
export const apiUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
};
