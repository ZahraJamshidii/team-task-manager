export type Role = "manager" | "member";
export interface Member {
  id: string;
  name: string;
  role: Role;
}