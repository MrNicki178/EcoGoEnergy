import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

interface UserRecord {
  username: string;
  passwordHash: string; // stored hash of password
}

interface AuthContextValue {
  user: string | null;
  isAuthenticated: boolean;
  signUp: (username: string, password: string) => Promise<void>;
  signIn: (username: string, password: string) => Promise<void>;
  signOut: () => void;
}

const USERS_KEY = "ecogo_users";
const CURRENT_USER_KEY = "ecogo_current_user";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function loadUsers(): UserRecord[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users: UserRecord[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(digest));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const current = localStorage.getItem(CURRENT_USER_KEY);
    if (current) setUser(current);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAuthenticated: !!user,
    signUp: async (username: string, password: string) => {
      const users = loadUsers();
      const exists = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
      if (exists) throw new Error("Username already exists");
      const passwordHash = await hashPassword(password);
      const newUsers = [...users, { username, passwordHash }];
      saveUsers(newUsers);
      localStorage.setItem(CURRENT_USER_KEY, username);
      setUser(username);
    },
    signIn: async (username: string, password: string) => {
      const users = loadUsers();
      const found = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
      if (!found) throw new Error("User not found");
      const passwordHash = await hashPassword(password);
      if (found.passwordHash !== passwordHash) throw new Error("Invalid password");
      localStorage.setItem(CURRENT_USER_KEY, username);
      setUser(username);
    },
    signOut: () => {
      localStorage.removeItem(CURRENT_USER_KEY);
      setUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
