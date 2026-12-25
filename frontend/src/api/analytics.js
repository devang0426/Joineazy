import { request } from "./client.js";

// Without a course, the numbers cover all of the professor's courses.
export const getAnalytics = (courseId) => request(`/analytics${courseId ? `?courseId=${courseId}` : ""}`);
