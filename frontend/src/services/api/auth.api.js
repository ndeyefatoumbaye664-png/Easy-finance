import { apiClient } from "./client";

export const authApi = {
  login: (credentials) => apiClient.post("/auth/login", credentials),
  register: (user) => apiClient.post("/auth/register", user),
  me: () => apiClient.get("/auth/me"),
  refresh: () => apiClient.post("/auth/refresh"),
  logout: () => apiClient.post("/auth/logout"),
  forgotPassword: (data) => apiClient.post("/auth/forgot-password", data),
  resetPassword: (token, data) =>
    apiClient.post(
      `/auth/reset-password/${encodeURIComponent(token)}`,
      data
    ),
};
