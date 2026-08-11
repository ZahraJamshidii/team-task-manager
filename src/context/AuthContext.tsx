import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import type { User } from "../types/auth";
import { loadJSON, saveJSON } from "../utils/storage";
import { simpleHash } from "../utils/hash";

const USERS_KEY = "ttm_users";
const SESSION_KEY = "ttm_session_user_id";

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextType {
  users: User[];
  currentUser: User | null;
  register: (name: string, email: string, password: string) => AuthResult;
  login: (email: string, password: string) => AuthResult;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [users, setUsers] = useState<User[]>(() =>
    loadJSON<User[]>(USERS_KEY, [])
  );

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const sessionId = loadJSON<string | null>(SESSION_KEY, null);
    const initialUsers = loadJSON<User[]>(USERS_KEY, []);
    return initialUsers.find((u) => u.id === sessionId) ?? null;
  });

  useEffect(() => {
    saveJSON(USERS_KEY, users);
  }, [users]);

  useEffect(() => {
    saveJSON(SESSION_KEY, currentUser ? currentUser.id : null);
  }, [currentUser]);

  function register(name: string, email: string, password: string): AuthResult {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
      return { ok: false, error: "All fields are required." };
    }

    if (users.some((u) => u.email === trimmedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      name: trimmedName,
      email: trimmedEmail,
      passwordHash: simpleHash(password),
      role: users.length === 0 ? "admin" : "member",
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);

    return { ok: true };
  }

  function login(email: string, password: string): AuthResult {
    const trimmedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email === trimmedEmail);

    if (!user || user.passwordHash !== simpleHash(password)) {
      return { ok: false, error: "Invalid email or password." };
    }

    setCurrentUser(user);
    return { ok: true };
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ users, currentUser, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
