import { apiRequest } from "../client";

type SessionUser = {
  id: string;
  tenantId: string;
  email: string;
};

export function getSession() {
  return apiRequest<SessionUser>("/api/v1/auth/me");
}

export function signup(payload: { fullName: string; email: string; password: string }) {
  return apiRequest<{ token: string; user: SessionUser }>("/api/v1/auth/session", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
