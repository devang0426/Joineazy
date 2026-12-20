import { request } from "./client.js";

export const listAssignments = () => request("/assignments");
export const getAssignment = (id) => request(`/assignments/${id}`);
export const createAssignment = (assignment) => request("/assignments", { method: "POST", body: assignment });
export const updateAssignment = (id, assignment) =>
  request(`/assignments/${id}`, { method: "PUT", body: assignment });
export const confirmSubmission = (id) => request(`/assignments/${id}/submission`, { method: "POST" });
