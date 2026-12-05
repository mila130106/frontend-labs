import { createContext, useCallback, useContext, useState } from "react";

const MOCK_USERS = [
  {
    id: "student",
    username: "student",
    password: "traffic",
    name: "Student",
  },
];

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const isAuthenticated = user !== null;

  const login = useCallback(({ username, password }) => {
    const normalizedUsername = String(username ?? "").trim();
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === normalizedUsername && candidate.password === password
    );

    if (!matchedUser) {
      return false;
    }

    setUser({
      id: matchedUser.id,
      name: matchedUser.name,
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}