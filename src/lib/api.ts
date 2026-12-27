import axios from "axios";
import type { InternalAxiosRequestConfig } from "axios";

import type { ApiResponse } from "../types/api.types";
import type { RefreshResponse } from "../features/auth/authTypes";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const baseURL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Separate client to prevent refresh interceptor loops.
const authClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let accessToken: string | null = null;

let refreshPromise: Promise<string> | null = null;

export const setAccessToken = (
  token: string | null
): void => {
  accessToken = token;
};

export const getAccessToken = (): string | null => {
  return accessToken;
};

export const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = authClient
      .post<ApiResponse<RefreshResponse>>("/auth/refresh")
      .then((response) => {
        const token = response.data.data.accessToken;

        if (!token) {
          throw new Error("Access token missing");
        }

        setAccessToken(token);

        return token;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

// Attach access token to requests.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// Refresh expired access token and retry once.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as
      | RetryConfig
      | undefined;

    const isAuthRequest =
      originalRequest?.url?.startsWith("/auth/");

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthRequest
    ) {
      originalRequest._retry = true;

      try {
        const token = await refreshAccessToken();

        originalRequest.headers.Authorization =
          `Bearer ${token}`;

        return api(originalRequest);
      } catch (refreshError) {
        setAccessToken(null);

        window.dispatchEvent(
          new Event("auth:session-expired")
        );

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export { authClient };
export default api;