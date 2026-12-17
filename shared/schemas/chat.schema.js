import { normalizeModality, normalizeMood } from './session.schema.js';

export const SSE_EVENTS = Object.freeze({
  META: 'meta',
  SAFETY: 'safety',
  TOKEN: 'token',
  CLINICAL_STATE: 'clinical_state',
  DONE: 'done',
  ERROR: 'error',
});

export const CRISIS_LEVELS = Object.freeze({
  NONE: 'none',
  ELEVATED: 'elevated',
  CRISIS: 'crisis',
});

export const MAX_MESSAGE_LENGTH = 4000;
export const MAX_HISTORY_MESSAGES = 40;

export function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-MAX_HISTORY_MESSAGES)
    .filter((entry) => entry && typeof entry.content === 'string' && entry.content.trim().length > 0)
    .map((entry) => ({
      role: entry.role === 'assistant' ? 'assistant' : 'user',
      content: entry.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }));
}

export function validateChatRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return { valid: false, error: 'Message cannot be empty.' };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.` };
  }

  const sessionId =
    typeof body.sessionId === 'string' && /^[a-zA-Z0-9_-]{8,80}$/.test(body.sessionId)
      ? body.sessionId
      : null;

  return {
    valid: true,
    data: {
      sessionId,
      message,
      modality: normalizeModality(body.modality),
      mood: normalizeMood(body.mood),
      ephemeral: Boolean(body.ephemeral),
      history: sanitizeHistory(body.history),
    },
  };
}

export function validateSummaryRequest(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const sessionId =
    typeof body.sessionId === 'string' && /^[a-zA-Z0-9_-]{8,80}$/.test(body.sessionId)
      ? body.sessionId
      : null;

  return {
    valid: true,
    data: {
      sessionId,
      messages: sanitizeHistory(body.messages),
      modality: normalizeModality(body.modality),
      mood: normalizeMood(body.mood),
    },
  };
}
