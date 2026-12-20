import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth.js";
import { clearToken, getToken, saveToken } from "../api/client.js";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  // After a page refresh we still have the token, but need to load the user again.
  useEffect(() => {
    if (!getToken()) return;

    authApi
      .getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  function startSession({ token, user }) {
    saveToken(token);
    setUser(user);
  }

  const login = async (credentials) => startSession(await authApi.login(credentials));
  const register = async (details) => startSession(await authApi.register(details));

  function logout() {
    clearToken();
    setUser(null);
  }

  return <AuthContext value={{ user, loading, login, register, logout }}>{children}</AuthContext>;
}
