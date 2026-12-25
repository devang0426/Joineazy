import { request } from "./client.js";

// Still used by the professor pages, which feature 16 moves to courses.
export const listAssignments = () => request("/assignments");

export const getAssignment = (id) => request(`/assignments/${id}`);
export const createAssignment = (assignment) => request("/assignments", { method: "POST", body: assignment });
export const updateAssignment = (id, assignment) =>
  request(`/assignments/${id}`, { method: "PUT", body: assignment });
export const acknowledge = (id) => request(`/assignments/${id}/acknowledge`, { method: "POST" });
export const listSubmissions = (id, status) =>
  request(`/assignments/${id}/submissions${status ? `?status=${status}` : ""}`);
