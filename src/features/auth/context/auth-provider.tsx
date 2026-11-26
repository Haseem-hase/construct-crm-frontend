'use client';

/**
 * Owns the browser's authentication state. The root layout wraps the app in
 * this provider so protected routes, the header, the sidebar, and the login
 * form all see the same current user and session status.
 *
 * On mount, it reads the stored tokens and restores the user through /auth/me.
 * After sign-in, it loads the verified profile before exposing the session.
 * It also handles session expiry and clears local state on logout. Session
 * revisions prevent late requests from restoring a session that already ended.
 */
import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { AuthContext, LoginOptions } from './auth-context';
import { authApi } from '../api/auth-api';
import { getAccessToken, getRefreshToken, setTokens, clearTokens, isTokenExpired } from '../../../lib/api/token';
import { MeUser, LoginRequest, LoginResult } from '../types/auth';
import axios from 'axios';
import { expireSession, invalidatePendingAuthRefreshes } from '../../../lib/api/client';
import { clearSelectedInventoryOrganization } from '../../inventory/utils/inventory-organization';

import { watchSessionExpiry } from '../../../lib/api/session-expiry';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<MeUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const logoutRequestRef = useRef<Promise<void> | null>(null);

  const sessionRevision = useRef(0);

  // Restore the session on mount and watch for expiry while the app is open.
  useEffect(() => {
    const revision = sessionRevision.current;
    let cancelled = false;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    // Clear the shared user and inventory organization when the session expires.
    const handleSessionExpired = () => {
      sessionRevision.current += 1;
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      clearSelectedInventoryOrganization();
      setUser(null);
      setIsAuthenticated(false);
      setIsLoading(false);
    };
    window.addEventListener('constructcrm:session-expired', handleSessionExpired);
    const stopWatching = watchSessionExpiry(expireSession);
    const isStale = () => cancelled || revision !== sessionRevision.current;

    // Refresh a missing access token when possible, then load the current user.
    const initializeAuth = async () => {
      if (isStale()) return;
      let accessToken = getAccessToken();
      const refreshToken = getRefreshToken();

      if (!accessToken && !refreshToken) {
        if (isStale()) return;
        setUser(null);
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      if (!refreshToken || isTokenExpired(refreshToken)) {
        expireSession();
        return;
      }

      try {
        if (!accessToken && refreshToken) {
          const refreshResponse = await authApi.refresh({ refreshToken });
          if (!refreshResponse.success || !refreshResponse.data?.accessToken || !refreshResponse.data?.refreshToken) {
            throw new Error('Session refresh failed');
          }
          if (isStale()) return;
          setTokens(refreshResponse.data.accessToken, refreshResponse.data.refreshToken);
          accessToken = refreshResponse.data.accessToken;
        }

        if (isStale()) return;
        const response = await authApi.getMe();
        if (isStale()) return;
        if (response.success && response.data?.user) {
          setUser(response.data.user);
          if (response.data.user.systemRole !== 'SUPER_ADMIN') clearSelectedInventoryOrganization();
          setIsAuthenticated(true);
          setIsLoading(false);
        } else {
          clearTokens();
          if (isStale()) return;
          setUser(null);
          setIsAuthenticated(false);
          setIsLoading(false);
        }
      } catch (error) {
        if (isStale()) return;
        const isInvalidSession = axios.isAxiosError(error) && error.response?.status === 401;
        if (isInvalidSession) {
          clearTokens();
          if (!isStale()) {
            setUser(null);
            setIsAuthenticated(false);
            setIsLoading(false);
          }
          return;
        }

        // A network or server failure does not prove that the stored session
        // is invalid. Keep protected routes in their existing loading state
        // and retry restoration without sending the user to /login.
        if (!isStale()) retryTimer = setTimeout(() => void initializeAuth(), 5000);
      }
    };

    initializeAuth();
    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      stopWatching();
      window.removeEventListener('constructcrm:session-expired', handleSessionExpired);
    };
  }, []);

  // Sign in, store the returned tokens, and verify the user through /auth/me.
  const login = async (credentials: LoginRequest, options?: LoginOptions): Promise<LoginResult> => {
    const revision = ++sessionRevision.current;
    try {
      const response = await authApi.login(credentials);
      if (revision !== sessionRevision.current) throw new Error('Your session ended. Please sign in again.');
      if (response.success && response.data) {
        const { accessToken, refreshToken } = response.data;
        setTokens(accessToken, refreshToken);
        const meResponse = await authApi.getMe();
        if (revision !== sessionRevision.current) throw new Error('Your session ended. Please sign in again.');
        if (!meResponse.success || !meResponse.data?.user) {
          clearTokens();
          setUser(null);
          setIsAuthenticated(false);
          throw new Error(meResponse.message || 'Unable to verify your account. Please try again.');
        }
        const verifiedUser = meResponse.data.user;
        const message = response.message || 'Logged in successfully.';
        let activated = false;
        // Publish the verified user once, either here or when the caller is ready.
        const activateSession = () => {
          if (activated || revision !== sessionRevision.current) return;
          activated = true;
          // Authorization decisions use the authenticated /auth/me payload,
          // whose systemRole is nullable for organization users.
          setUser(verifiedUser);
          if (verifiedUser.systemRole !== 'SUPER_ADMIN') clearSelectedInventoryOrganization();
          setIsAuthenticated(true);
        };
        if (!options?.deferSessionActivation) {
          activateSession();
        }
        return { user: verifiedUser, message, activateSession };
      } else {
        // If the backend returns a 200 with success: false (though unusual for standard errors)
        throw new Error(response.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Clear the local session immediately and ask the API to revoke the refresh token.
  const logout = () => {
    if (logoutRequestRef.current) return logoutRequestRef.current;

    const refreshToken = getRefreshToken();
    sessionRevision.current += 1;
    invalidatePendingAuthRefreshes();
    clearSelectedInventoryOrganization();
    clearTokens();
    setUser(null);
    setIsAuthenticated(false);
    setIsLoading(false);

    const request = (async () => {
      if (!refreshToken) return;
      try {
        await authApi.logout({ refreshToken });
      } catch {
        // Local logout remains complete if the backend is unavailable.
      }
    })();
    logoutRequestRef.current = request.finally(() => {
      logoutRequestRef.current = null;
    });
    return logoutRequestRef.current;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
