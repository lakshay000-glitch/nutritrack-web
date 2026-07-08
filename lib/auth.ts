export type SessionUser = {
  id: string;
  email: string;
  role: "USER" | "COACH" | "ADMIN" | "SUPER_ADMIN";
};

export async function getCurrentUser(): Promise<SessionUser | null> {
  return {
    id: "demo-user",
    email: "demo@nutritrack.app",
    role: "USER"
  };
}
