import { createContext } from "react";

import type {
  User,
  Organization,
  LoginRequest,
  RegisterRequest,
} from "../features/auth/authTypes";

export interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (data: LoginRequest) => Promise<void>;

  register: (data: RegisterRequest) => Promise<void>;

  logout: () => Promise<void>;
}

export const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);