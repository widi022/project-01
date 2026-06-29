import { api, type Session } from "@/lib/api";

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = LoginPayload & {
  name: string;
  phone: string;
  confirmPassword: string;
};

export function loginUser(body: LoginPayload) {
  return api<Session>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function registerUser(body: RegisterPayload) {
  return api("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(body),
  });
}
