import { normalizeModality, normalizeMood } from '@serenemind/shared/session';

export function createSessionController({ sessionStore }) {
  function create(req, res) {
    const { modality, mood, ephemeral } = req.body || {};
    const session = sessionStore.createSession({
      modality: normalizeModality(modality),
      mood: normalizeMood(mood),
      ephemeral: Boolean(ephemeral),
    });
    res.status(201).json({
      sessionId: session.id,
      modality: session.modality,
      mood: session.mood,
      ephemeral: session.ephemeral,
      createdAt: session.createdAt,
    });
  }

  function get(req, res) {
    const session = sessionStore.getSession(req.params.id);
    if (!session) {
      res.status(404).json({ error: 'Session not found or expired.' });
      return;
    }
    res.json(session);
  }

  function remove(req, res) {
    sessionStore.deleteSession(req.params.id);
    res.status(204).end();
  }

  return { create, get, remove };
}
