import api from "../../lib/api";

import type { ApiResponse } from "../../types/api.types";

import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "./authTypes";

export const loginApi = async (
  data: LoginRequest
) => {
  const response = await api.post<
    ApiResponse<AuthResponse>
  >("/auth/login", data);

  return response.data;
};

export const registerApi = async (
  data: RegisterRequest
) => {
  const response = await api.post<
    ApiResponse<AuthResponse>
  >("/auth/register", data);

  return response.data;
};

export const refreshApi = async () => {
  const response = await api.post<
    ApiResponse<{ accessToken: string }>
  >("/auth/refresh");

  return response.data;
};

export const logoutApi = async () => {
  const response = await api.post<
    ApiResponse<null>
  >("/auth/logout");

  return response.data;
};