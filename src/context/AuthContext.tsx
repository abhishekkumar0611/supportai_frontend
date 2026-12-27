import { useEffect, useState } from "react";

import type { ReactNode } from "react";

import { AuthContext } from "./authContext";

import {
  loginApi,
  registerApi,
  logoutApi,
} from "../features/auth/authApi";

import {
  setAccessToken,
  refreshAccessToken,
  authClient,
} from "../lib/api";

import type {
  User,
  Organization,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../features/auth/authTypes";

import type { ApiResponse } from "../types/api.types";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const [organization, setOrganization] =
    useState<Organization | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const clearSession = () => {
    setAccessToken(null);
    setUser(null);
    setOrganization(null);
  };

  const applySession = (data: AuthResponse) => {
    setAccessToken(data.accessToken);
    setUser(data.user);
    setOrganization(data.organization ?? null);
  };

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      try {
        const token = await refreshAccessToken();

        // Load the authenticated user after refresh.
        const response = await authClient.get<
          ApiResponse<{
            user: User;
            organization?: Organization;
          }>
        >("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (active) {
          setUser(response.data.data.user);

          setOrganization(
            response.data.data.organization ?? null
          );
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    const handleSessionExpired = () => {
      clearSession();
    };

    window.addEventListener(
      "auth:session-expired",
      handleSessionExpired
    );

    void restoreSession();

    return () => {
      active = false;

      window.removeEventListener(
        "auth:session-expired",
        handleSessionExpired
      );
    };
  }, []);

  const login = async (data: LoginRequest) => {
    const result = await loginApi(data);

    applySession(result);
  };

  const register = async (data: RegisterRequest) => {
    const result = await registerApi(data);

    applySession(result);
  };

  const logout = async () => {
    try {
      await logoutApi();
    } finally {
      clearSession();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}