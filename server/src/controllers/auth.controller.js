import { validateSignInRequest, validateSignUpRequest } from '@serenemind/shared/auth';
import { AUTH_COOKIE_NAME } from '../middleware/auth.js';
import {
  generateAuthToken,
  hashAuthToken,
  hashPassword,
  verifyPassword,
} from '../storage/password.js';

function setAuthCookie(res, token, { maxAgeSeconds, isProduction }) {
  const parts = [
    `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isProduction) {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearAuthCookie(res, { isProduction }) {
  const parts = [
    `${AUTH_COOKIE_NAME}=`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    'Max-Age=0',
  ];
  if (isProduction) {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function createAuthController({ db, authSessionTtlMs, isProduction }) {
  const maxAgeSeconds = Math.max(60, Math.floor(authSessionTtlMs / 1000));

  function signUp(req, res) {
    const parsed = validateSignUpRequest(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { email, password, name } = parsed.data;
    const existing = db.findUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = hashPassword(password);
    const user = db.createUser({ email, name, passwordHash });

    const token = generateAuthToken();
    db.createAuthSession({
      userId: user.id,
      tokenHash: hashAuthToken(token),
      ttlMs: authSessionTtlMs,
    });

    setAuthCookie(res, token, { maxAgeSeconds, isProduction });
    res.status(201).json({ user });
  }

  function signIn(req, res) {
    const parsed = validateSignInRequest(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    const { email, password } = parsed.data;
    const row = db.findUserByEmail(email);
    if (!row || !verifyPassword(password, row.password_hash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = generateAuthToken();
    db.createAuthSession({
      userId: row.id,
      tokenHash: hashAuthToken(token),
      ttlMs: authSessionTtlMs,
    });

    setAuthCookie(res, token, { maxAgeSeconds, isProduction });
    res.json({ user: db.toPublicUser(row) });
  }

  function signOut(req, res) {
    if (req.authTokenHash) {
      db.deleteAuthSession(req.authTokenHash);
    }
    clearAuthCookie(res, { isProduction });
    res.status(204).end();
  }

  function me(req, res) {
    res.json({ user: req.user || null });
  }

  function deleteAccount(req, res) {
    db.deleteUser(req.user.id);
    clearAuthCookie(res, { isProduction });
    res.status(204).end();
  }

  return { signUp, signIn, signOut, me, deleteAccount };
}
