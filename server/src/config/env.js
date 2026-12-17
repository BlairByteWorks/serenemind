import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function resolveEncryptionKey(env, dbPath) {
  if (env.SESSION_ENCRYPTION_KEY && /^[0-9a-fA-F]{64}$/.test(env.SESSION_ENCRYPTION_KEY)) {
    return Buffer.from(env.SESSION_ENCRYPTION_KEY, 'hex');
  }

  if (dbPath !== ':memory:') {
    const dir = path.dirname(dbPath);
    fs.mkdirSync(dir, { recursive: true });
    const keyFile = path.join(dir, '.encryption.key');
    try {
      if (fs.existsSync(keyFile)) {
        const storedHex = fs.readFileSync(keyFile, 'utf8').trim();
        if (/^[0-9a-fA-F]{64}$/.test(storedHex)) {
          return Buffer.from(storedHex, 'hex');
        }
      }
      const generated = crypto.randomBytes(32);
      fs.writeFileSync(keyFile, generated.toString('hex'), { mode: 0o600 });
      return generated;
    } catch {
      // fall through to ephemeral key if filesystem is read-only
    }
  }

  return crypto.randomBytes(32);
}

export function loadServerConfig(env = process.env) {
  const port = Number(env.API_PORT || env.SERVER_PORT || 3001);
  const host = env.API_HOST || '127.0.0.1';
  const allowedOrigin = env.CLIENT_ORIGIN || '*';
  const defaultDbPath = fileURLToPath(new URL('../../data/serenemind.db', import.meta.url));
  const dbPath = env.DATABASE_PATH ? String(env.DATABASE_PATH).trim() : defaultDbPath;

  const encryptionKey = resolveEncryptionKey(env, dbPath);
  const sessionTtlMs = Number(env.SESSION_TTL_MS || 1000 * 60 * 60 * 4);
  const authSessionTtlMs = Number(env.AUTH_SESSION_TTL_MS || 1000 * 60 * 60 * 24 * 14);

  return {
    port: Number.isFinite(port) && port > 0 ? port : 3001,
    host,
    allowedOrigin,
    dbPath,
    encryptionKey,
    sessionTtlMs,
    authSessionTtlMs,
    isProduction: env.NODE_ENV === 'production',
  };
}
