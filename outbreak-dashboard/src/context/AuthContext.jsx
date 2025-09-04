import React, { createContext, useState, useContext } from "react";

// Create Context
const AuthContext = createContext();

// Custom Hook to use AuthContext
export function useAuth() {
  return useContext(AuthContext);
}

// Provider Component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Simulate login (you will connect this to backend later)
  const login = (userData) => {
    setUser(userData);
  };

  // Logout
  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
