import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { createCipher } from './encryption.js';

function toPublicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    preferredModality: row.preferred_modality || 'reflective',
    createdAt: row.created_at,
  };
}

export function createDatabase({ dbPath, encryptionKey }) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const sqlite = new DatabaseSync(dbPath);
  const cipher = createCipher(encryptionKey);

  sqlite.exec('PRAGMA foreign_keys = ON;');
  if (dbPath !== ':memory:') {
    sqlite.exec('PRAGMA journal_mode = WAL;');
  }

  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      preferred_modality TEXT NOT NULL DEFAULT 'reflective',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS auth_sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS journal_entries (
      id TEXT NOT NULL,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      payload_encrypted TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, id)
    );

    CREATE INDEX IF NOT EXISTS idx_auth_sessions_user ON auth_sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_journal_entries_updated ON journal_entries(user_id, updated_at DESC);
  `);

  const insertUserStmt = sqlite.prepare(`
    INSERT INTO users (id, email, name, password_hash, preferred_modality, created_at, updated_at)
    VALUES (?, ?, ?, ?, 'reflective', ?, ?)
  `);
  const findUserByEmailStmt = sqlite.prepare('SELECT * FROM users WHERE email = ?');
  const findUserByIdStmt = sqlite.prepare('SELECT * FROM users WHERE id = ?');
  const deleteUserStmt = sqlite.prepare('DELETE FROM users WHERE id = ?');

  const insertSessionStmt = sqlite.prepare(`
    INSERT INTO auth_sessions (token_hash, user_id, created_at, expires_at)
    VALUES (?, ?, ?, ?)
  `);
  const pruneSessionsStmt = sqlite.prepare('DELETE FROM auth_sessions WHERE expires_at <= ?');
  const getSessionUserStmt = sqlite.prepare(`
    SELECT u.*
    FROM auth_sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `);
  const deleteSessionStmt = sqlite.prepare('DELETE FROM auth_sessions WHERE token_hash = ?');

  const listJournalStmt = sqlite.prepare(`
    SELECT id, payload_encrypted, updated_at
    FROM journal_entries
    WHERE user_id = ?
    ORDER BY updated_at DESC
  `);
  const getJournalEntryStmt = sqlite.prepare(`
    SELECT updated_at FROM journal_entries WHERE user_id = ? AND id = ?
  `);
  const upsertJournalStmt = sqlite.prepare(`
    INSERT INTO journal_entries (id, user_id, payload_encrypted, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, id) DO UPDATE SET
      payload_encrypted = excluded.payload_encrypted,
      updated_at = excluded.updated_at
  `);
  const deleteJournalEntryStmt = sqlite.prepare(
    'DELETE FROM journal_entries WHERE user_id = ? AND id = ?'
  );
  const wipeJournalStmt = sqlite.prepare('DELETE FROM journal_entries WHERE user_id = ?');

  function createUser({ email, name, passwordHash }) {
    const id = `usr_${crypto.randomBytes(12).toString('hex')}`;
    const now = new Date().toISOString();
    insertUserStmt.run(id, email, name, passwordHash, now, now);
    return toPublicUser(findUserByIdStmt.get(id));
  }

  function findUserByEmail(email) {
    return findUserByEmailStmt.get(email) || null;
  }

  function findUserById(id) {
    return toPublicUser(findUserByIdStmt.get(id));
  }

  function deleteUser(id) {
    return deleteUserStmt.run(id);
  }

  function createAuthSession({ userId, tokenHash, ttlMs }) {
    const nowMs = Date.now();
    pruneSessionsStmt.run(nowMs);
    insertSessionStmt.run(tokenHash, userId, new Date(nowMs).toISOString(), nowMs + ttlMs);
  }

  function getAuthSession(tokenHash) {
    const nowMs = Date.now();
    pruneSessionsStmt.run(nowMs);
    const row = getSessionUserStmt.get(tokenHash, nowMs);
    return toPublicUser(row);
  }

  function deleteAuthSession(tokenHash) {
    if (!tokenHash) return;
    deleteSessionStmt.run(tokenHash);
  }

  function listJournalEntries(userId) {
    const rows = listJournalStmt.all(userId);
    const items = [];
    for (const row of rows) {
      try {
        const envelope = JSON.parse(row.payload_encrypted);
        const decrypted = cipher.decrypt(envelope);
        items.push({ ...decrypted, id: row.id, updatedAt: row.updated_at });
      } catch {
        // skip corrupted or key-mismatched entry safely
      }
    }
    return items;
  }

  function upsertJournalEntry(userId, entry, { onlyIfNewer = false } = {}) {
    if (onlyIfNewer) {
      const existing = getJournalEntryStmt.get(userId, entry.id);
      if (existing && existing.updated_at >= entry.updatedAt) {
        return;
      }
    }
    const encrypted = JSON.stringify(cipher.encrypt(entry));
    upsertJournalStmt.run(entry.id, userId, encrypted, entry.updatedAt);
  }

  function deleteJournalEntry(userId, entryId) {
    deleteJournalEntryStmt.run(userId, entryId);
  }

  function wipeJournalEntries(userId) {
    wipeJournalStmt.run(userId);
  }

  function close() {
    sqlite.close();
  }

  return {
    createUser,
    findUserByEmail,
    findUserById,
    deleteUser,
    createAuthSession,
    getAuthSession,
    deleteAuthSession,
    listJournalEntries,
    upsertJournalEntry,
    deleteJournalEntry,
    wipeJournalEntries,
    toPublicUser,
    close,
  };
}
