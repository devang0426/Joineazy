import { request } from "./client.js";

export const listCourses = () => request("/courses");
export const getCourse = (id) => request(`/courses/${id}`);
