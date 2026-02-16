import React, { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { department, username }

  useEffect(() => {
    const token = localStorage.getItem("token");
    const department = localStorage.getItem("department");
    const username = localStorage.getItem("username");
    if (token && department && username) setUser({ department, username });
  }, []);

  const login = ({ token, department, username }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("department", department);
    localStorage.setItem("username", username);
    setUser({ department, username });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("department");
    localStorage.removeItem("username");
    setUser(null);
  };

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
