import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth.js";
import { clearToken, getToken, saveToken } from "../api/client.js";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  // A short "Welcome back" shown after logging in, before the home page opens.
  const [greeting, setGreeting] = useState("");

  // After a page refresh we still have the token, but need to load the user again.
  useEffect(() => {
    if (!getToken()) return;

    authApi
      .getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  function startSession({ token, user }, message) {
    saveToken(token);
    setUser(user);
    setGreeting(`${message}, ${user.name.split(" ")[0]}`);
    setTimeout(() => setGreeting(""), 900);
  }

  const login = async (credentials) => startSession(await authApi.login(credentials), "Welcome back");
  const register = async (details) => startSession(await authApi.register(details), "Welcome");

  function logout() {
    clearToken();
    setUser(null);
  }

  return <AuthContext value={{ user, loading, greeting, login, register, logout }}>{children}</AuthContext>;
}
