import { hashAuthToken } from '../storage/password.js';

export const AUTH_COOKIE_NAME = 'sm_auth';

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;

  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const rawValue = pair.slice(idx + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(rawValue);
    } catch {
      cookies[key] = rawValue;
    }
  }
  return cookies;
}

export function attachAuth({ db }) {
  return (req, _res, next) => {
    req.user = null;
    req.authTokenHash = null;

    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[AUTH_COOKIE_NAME];
    if (!token) {
      next();
      return;
    }

    const tokenHash = hashAuthToken(token);
    const user = db.getAuthSession(tokenHash);
    if (user) {
      req.user = user;
      req.authTokenHash = tokenHash;
    }
    next();
  };
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    res.status(401).json({ error: 'Please sign in to access this resource.' });
    return;
  }
  next();
}
