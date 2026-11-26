/**
 * Defines the shared authentication contract for the frontend. AuthProvider
 * supplies the current user, loading and sign-in status, and login and logout
 * actions. Components read this contract through useAuth instead of passing
 * session state through each level of the component tree.
 *
 * The context starts as undefined so useAuth can catch components rendered
 * outside the provider.
 */
import { createContext } from 'react';
import { MeUser, LoginRequest, LoginResult } from '../types/auth';

// Lets the login form choose when to expose the verified session to the UI.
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
