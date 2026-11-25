import { createContext } from 'react';
import { MeUser, LoginRequest, LoginResult } from '../types/auth';

export interface LoginOptions {
  deferSessionActivation?: boolean;
}

export interface AuthContextType {
  user: MeUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest, options?: LoginOptions) => Promise<LoginResult>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
