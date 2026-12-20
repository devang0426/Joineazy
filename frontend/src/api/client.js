// The backend address, with or without a trailing slash.
const backendUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export const getToken = () => localStorage.getItem("token");
export const saveToken = (token) => localStorage.setItem("token", token);
export const clearToken = () => localStorage.removeItem("token");

// Every API call goes through here. Throws an Error with a message we can show.
export async function request(path, { method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${backendUrl}/api${path}`, { method, headers, body: JSON.stringify(body) }).catch(() => {
    throw new Error("Cannot reach the server. Please try again.");
  });

  if (response.status === 401 && token) {
    clearToken();
    window.location.assign("/login");
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}
