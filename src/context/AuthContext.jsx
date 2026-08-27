import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("meridian_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() =>
    localStorage.getItem("meridian_token")
  );
  const [loading, setLoading] = useState(true);

  // On first load, if we have a token, confirm it's still valid and
  // refresh the user object from the backend.
  useEffect(() => {
    async function bootstrap() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        if (data.success) {
          setUser(data.user);
          localStorage.setItem("meridian_user", JSON.stringify(data.user));
        }
      } catch {
        setToken(null);
        setUser(null);
        localStorage.removeItem("meridian_token");
        localStorage.removeItem("meridian_user");
      } finally {
        setLoading(false);
      }
    }
    bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function persistSession(nextToken, nextUser) {
    setToken(nextToken);
    setUser(nextUser);
    localStorage.setItem("meridian_token", nextToken);
    localStorage.setItem("meridian_user", JSON.stringify(nextUser));
  }

  async function signup(payload) {
    const { data } = await api.post("/auth/signup", payload);
    if (!data.success) throw new Error(data.message || "Signup failed");
    persistSession(data.token, data.user);
    return data.user;
  }

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    if (!data.success) throw new Error(data.message || "Login failed");
    persistSession(data.token, data.user);
    return data.user;
  }

  async function forgotPassword(email, newPassword) {
    const { data } = await api.post("/auth/forgot-password", {
      email,
      newPassword,
    });
    if (!data.success) throw new Error(data.message || "Reset failed");
    return data;
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("meridian_token");
    localStorage.removeItem("meridian_user");
    api.post("/auth/logout").catch(() => {});
    toast.success("Logged out");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        isAdmin: !!user?.isAdmin,
        signup,
        login,
        logout,
        forgotPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
