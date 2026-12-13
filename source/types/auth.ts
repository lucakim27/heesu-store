import type { User } from "@/types/user";

export interface DummyLoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  user: User | null;
  isSigningIn: boolean;
  errorMessage: string | null;
  isAuthInitialized: boolean;
}

export interface LoginPayload {
  username: string;
  password: string;
}
