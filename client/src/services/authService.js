import api from "./api.js";

export const loginRequest = (email, password) =>
  api.post("/auth/login", { email, password }).then((res) => res.data);

export const getMeRequest = () => api.get("/auth/me").then((res) => res.data);
