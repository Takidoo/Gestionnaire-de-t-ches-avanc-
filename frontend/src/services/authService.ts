import { api } from "./api";
import type { AuthResponse, User } from "../types";

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
    return data;
  },

  async register(email: string, password: string, username: string): Promise<User> {
    const { data } = await api.post<{ user: User }>("/auth/register", {
      email,
      password,
      username,
    });
    return data.user;
  },
};
