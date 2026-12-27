import { authClient } from "../../lib/api";

import type { ApiResponse } from "../../types/api.types";

import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "./authTypes";

export const loginApi = async (
  data: LoginRequest
): Promise<AuthResponse> => {
  const response = await authClient.post<
    ApiResponse<AuthResponse>
  >("/auth/login", data);

  return response.data.data;
};

export const registerApi = async (
  data: RegisterRequest
): Promise<AuthResponse> => {
  const response = await authClient.post<
    ApiResponse<AuthResponse>
  >("/auth/register", data);

  return response.data.data;
};

export const logoutApi = async (): Promise<void> => {
  await authClient.post("/auth/logout");
};