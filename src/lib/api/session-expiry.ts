/**
 * The auth provider uses watchSessionExpiry to end an idle browser session
 * when the refresh token expires. The watcher checks immediately, schedules
 * another check at expiry, and calls the supplied callback if credentials
 * exist but the refresh token is missing, malformed, or expired.
 *
 * Token changes reschedule the timer. Window focus, pageshow, and visibility
 * changes trigger fresh checks because a background or sleeping tab can
 * delay timers. Long delays are capped at the browser timer limit and
 * checked again later. The returned cleanup stops the timer and removes
 * all listeners when the auth provider unmounts.
 */
import { getAccessToken, getRefreshToken, getTokenExpiresAt, TOKENS_CHANGED_EVENT } from './token';

/** End idle sessions at refresh expiry, and recheck after a sleeping tab wakes. */
export function watchSessionExpiry(onExpired: () => void): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const check = () => {
    clearTimeout(timer);
    const refreshToken = getRefreshToken();
    if (!refreshToken && !getAccessToken()) return;

    const expiresAt = refreshToken ? getTokenExpiresAt(refreshToken) : null;
    const remaining = expiresAt === null ? 0 : expiresAt - Date.now();
    if (remaining <= 0) {
      onExpired();
      return;
    }

    // Browsers overflow delays above a signed 32-bit integer (about 25 days).
    timer = setTimeout(check, Math.min(remaining, 2_147_483_647));
  };

  window.addEventListener(TOKENS_CHANGED_EVENT, check);
  window.addEventListener('focus', check);
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', check);
  check();

  return () => {
    clearTimeout(timer);
    window.removeEventListener(TOKENS_CHANGED_EVENT, check);
    window.removeEventListener('focus', check);
    window.removeEventListener('pageshow', check);
    document.removeEventListener('visibilitychange', check);
  };
}
