import { request } from "./client.js";

export const listGroups = () => request("/groups");
export const getMyGroup = () => request("/groups/me");
export const createGroup = (name) => request("/groups", { method: "POST", body: { name } });
export const addMember = (emailOrId) => request("/groups/me/members", { method: "POST", body: { emailOrId } });
export const removeMember = (userId) => request(`/groups/me/members/${userId}`, { method: "DELETE" });
