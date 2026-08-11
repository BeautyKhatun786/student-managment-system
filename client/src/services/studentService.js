import api from "./api.js";

export const getStudents = (params) =>
  api.get("/students", { params }).then((res) => res.data);

export const getStudentById = (id) =>
  api.get(`/students/${id}`).then((res) => res.data);

export const createStudent = (formData) =>
  api
    .post("/students", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => res.data);

export const updateStudent = (id, formData) =>
  api
    .put(`/students/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => res.data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`).then((res) => res.data);
