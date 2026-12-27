export interface User {
  _id: string;
  name: string;
  email: string;
  role?: string;
}

export interface Organization {
  _id: string;
  name: string;
  slug: string;
  plan: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  organizationName: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  organization?: Organization;
}

export interface RefreshResponse {
  accessToken: string;
  user?: User;
  organization?: Organization;
}