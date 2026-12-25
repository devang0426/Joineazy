import { request } from "./client.js";

// Every group belongs to a course, so each call names one.
export const listGroups = (courseId) => request(`/courses/${courseId}/groups`);
export const getMyGroup = (courseId) => request(`/courses/${courseId}/group`);
export const createGroup = (courseId, name) =>
  request(`/courses/${courseId}/groups`, { method: "POST", body: { name } });
// Professors only: { name, leaderId, memberIds } from students enrolled in the course.
export const createGroupForStudents = (courseId, group) =>
  request(`/courses/${courseId}/groups`, { method: "POST", body: group });
export const addMember = (courseId, emailOrId) =>
  request(`/courses/${courseId}/group/members`, { method: "POST", body: { emailOrId } });
export const removeMember = (courseId, userId) =>
  request(`/courses/${courseId}/group/members/${userId}`, { method: "DELETE" });
