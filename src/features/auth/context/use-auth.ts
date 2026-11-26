/**
 * Gives components a typed way to read the shared auth state and call login
 * or logout. Protected layouts use it to decide whether to wait or redirect,
 * and shared UI uses it to display the user and sign out.
 *
 * It throws a clear error when a component calls it outside AuthProvider,
 * where no session state is available.
 */
import { useContext } from 'react';
import { AuthContext, AuthContextType } from './auth-context';

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
