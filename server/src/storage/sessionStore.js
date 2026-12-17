import crypto from 'node:crypto';
import { normalizeModality, normalizeMood } from '@serenemind/shared/session';
import { createCipher } from './encryption.js';

export function createSessionStore({ encryptionKey, ttlMs = 1000 * 60 * 60 * 4 }) {
  const cipher = createCipher(encryptionKey);
  const records = new Map();

  function pruneExpired() {
    const now = Date.now();
    for (const [id, entry] of records.entries()) {
      if (entry.expiresAt <= now) {
        records.delete(id);
      }
    }
  }

  function createSession({ modality = 'reflective', mood = null, ephemeral = false } = {}) {
    pruneExpired();
    const id = `sm_${crypto.randomBytes(12).toString('hex')}`;
    const now = new Date().toISOString();
    const session = {
      id,
      modality: normalizeModality(modality),
      mood: normalizeMood(mood),
      ephemeral: Boolean(ephemeral),
      createdAt: now,
      updatedAt: now,
      messages: [],
    };

    if (!session.ephemeral) {
      records.set(id, {
        encrypted: cipher.encrypt(session),
        expiresAt: Date.now() + ttlMs,
      });
    }

    return session;
  }

  function getSession(id) {
    pruneExpired();
    if (!id || !records.has(id)) return null;
    const entry = records.get(id);
    entry.expiresAt = Date.now() + ttlMs;
    return cipher.decrypt(entry.encrypted);
  }

  function saveSession(session) {
    if (!session || !session.id || session.ephemeral) return session;
    pruneExpired();
    const updated = {
      ...session,
      updatedAt: new Date().toISOString(),
    };
    records.set(session.id, {
      encrypted: cipher.encrypt(updated),
      expiresAt: Date.now() + ttlMs,
    });
    return updated;
  }

  function deleteSession(id) {
    return records.delete(id);
  }

  return {
    createSession,
    getSession,
    saveSession,
    deleteSession,
    size: () => records.size,
  };
}
