import { request } from "./client.js";

export const register = (details) => request("/auth/register", { method: "POST", body: details });
export const login = (credentials) => request("/auth/login", { method: "POST", body: credentials });
export const getMe = () => request("/auth/me");
