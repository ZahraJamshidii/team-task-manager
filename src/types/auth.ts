export type AuthRole = "admin" | "member";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: AuthRole;
  createdAt: string;
}
