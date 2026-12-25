import { request } from "./client.js";

export const getAssignment = (id) => request(`/assignments/${id}`);
export const createAssignment = (assignment) => request("/assignments", { method: "POST", body: assignment });
export const updateAssignment = (id, assignment) =>
  request(`/assignments/${id}`, { method: "PUT", body: assignment });
export const acknowledge = (id) => request(`/assignments/${id}/acknowledge`, { method: "POST" });
export const listSubmissions = (id, status) =>
  request(`/assignments/${id}/submissions${status ? `?status=${status}` : ""}`);
