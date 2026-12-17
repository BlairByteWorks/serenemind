import { normalizeModality, normalizeMood } from './session.schema.js';
import { MAX_HISTORY_MESSAGES, MAX_MESSAGE_LENGTH } from './chat.schema.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ENTRY_ID_REGEX = /^[a-zA-Z0-9_-]{4,80}$/;

function sanitizeJournalMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .slice(-MAX_HISTORY_MESSAGES)
    .filter((entry) => entry && typeof entry.content === 'string' && entry.content.trim().length > 0)
    .map((entry, idx) => ({
      id:
        typeof entry.id === 'string' && entry.id.trim().length > 0
          ? entry.id.trim().slice(0, 80)
          : `msg_${Date.now()}_${idx}`,
      role: entry.role === 'assistant' ? 'assistant' : 'user',
      content: entry.content.trim().slice(0, MAX_MESSAGE_LENGTH),
      createdAt:
        typeof entry.createdAt === 'string' && !Number.isNaN(Date.parse(entry.createdAt))
          ? entry.createdAt
          : new Date().toISOString(),
    }));
}

function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function validateSignUpRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const email = normalizeEmail(body.email);
  if (!email || email.length > 120 || !EMAIL_REGEX.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const password = typeof body.password === 'string' ? body.password : '';
  if (password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters long.' };
  }
  if (password.length > 128) {
    return { valid: false, error: 'Password must be 128 characters or fewer.' };
  }

  const rawName = typeof body.name === 'string' ? body.name.trim().slice(0, 60) : '';
  const fallbackName = email.split('@')[0].slice(0, 40) || 'Friend';

  return {
    valid: true,
    data: {
      email,
      password,
      name: rawName || fallbackName,
    },
  };
}

export function validateSignInRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const email = normalizeEmail(body.email);
  if (!email || !EMAIL_REGEX.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const password = typeof body.password === 'string' ? body.password : '';
  if (!password) {
    return { valid: false, error: 'Please enter your password.' };
  }

  return {
    valid: true,
    data: {
      email,
      password,
    },
  };
}

export function validateJournalEntry(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Journal entry must be a JSON object.' };
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  if (!ENTRY_ID_REGEX.test(id)) {
    return { valid: false, error: 'Invalid journal entry identifier.' };
  }

  const remoteSessionId =
    typeof body.remoteSessionId === 'string' && ENTRY_ID_REGEX.test(body.remoteSessionId)
      ? body.remoteSessionId
      : null;

  const summary =
    body.summary && typeof body.summary === 'object' && !Array.isArray(body.summary)
      ? body.summary
      : null;

  const updatedAt =
    typeof body.updatedAt === 'string' && !Number.isNaN(Date.parse(body.updatedAt))
      ? new Date(body.updatedAt).toISOString()
      : new Date().toISOString();

  return {
    valid: true,
    data: {
      id,
      remoteSessionId,
      modality: normalizeModality(body.modality),
      mood: normalizeMood(body.mood),
      ephemeral: false,
      messages: sanitizeJournalMessages(body.messages),
      summary,
      updatedAt,
    },
  };
}

export function validateJournalSyncRequest(body) {
  if (!body || typeof body !== 'object' || !Array.isArray(body.sessions)) {
    return { valid: false, error: 'Sync payload must include a sessions array.' };
  }

  const validEntries = [];
  for (const raw of body.sessions.slice(0, 30)) {
    const parsed = validateJournalEntry(raw);
    if (parsed.valid) {
      validEntries.push(parsed.data);
    }
  }

  return {
    valid: true,
    data: {
      sessions: validEntries,
    },
  };
}
