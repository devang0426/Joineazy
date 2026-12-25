// The same rules the API applies, so most mistakes are caught before sending.
const required = (message) => (value) => (value.trim() ? "" : message);

export const nameRule = required("Enter your name");

export function emailRule(value) {
  if (!value.trim()) return "Enter your email";
  return /^\S+@\S+\.\S+$/.test(value.trim()) ? "" : "Enter a valid email, like name@college.edu";
}

export function studentIdRule(value) {
  if (!value.trim()) return "Enter your student ID";
  return /^[A-Za-z0-9/-]+$/.test(value.trim()) ? "" : "Student ID can only contain letters, numbers, - and /";
}

export const passwordRule = required("Enter your password");

export function newPasswordRule(value) {
  if (value.length < 8) return "Password must be at least 8 characters";
  return value.length > 72 ? "Password must be at most 72 characters" : "";
}
