import axios from "axios";
import { getAccessToken, setAccessToken } from "./auth-token";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000/api/v1",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let refreshRequest;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    const url = request?.url ?? "";
    const isAuthRequest =
      /\/auth\/(login|refresh|forgot-password|reset-password)/.test(url);

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      isAuthRequest
    ) {
      return Promise.reject(error);
    }

    request._retry = true;

    try {
      if (!refreshRequest) {
        refreshRequest = apiClient
          .post("/auth/refresh")
          .then((response) => {
            const token = response.data?.data?.accessToken;

            if (!token) {
              throw new Error("Le serveur n'a pas renvoyé de jeton d'accès.");
            }

            setAccessToken(token);
            return token;
          })
          .finally(() => {
            refreshRequest = null;
          });
      }

      const token = await refreshRequest;
      request.headers.Authorization = `Bearer ${token}`;
      return apiClient(request);
    } catch (refreshError) {
      setAccessToken(null);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("auth:session-expired"));
      }
      return Promise.reject(refreshError);
    }
  }
);
