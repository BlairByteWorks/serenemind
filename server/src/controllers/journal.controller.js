import { validateJournalEntry, validateJournalSyncRequest } from '@serenemind/shared/auth';

export function createJournalController({ db }) {
  function list(req, res) {
    const sessions = db.listJournalEntries(req.user.id);
    res.json({ sessions });
  }

  function upsert(req, res) {
    const parsed = validateJournalEntry({ ...req.body, id: req.params.id });
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    db.upsertJournalEntry(req.user.id, parsed.data);
    res.json({ saved: true });
  }

  function sync(req, res) {
    const parsed = validateJournalSyncRequest(req.body);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    for (const entry of parsed.data.sessions) {
      db.upsertJournalEntry(req.user.id, entry, { onlyIfNewer: true });
    }

    const sessions = db.listJournalEntries(req.user.id);
    res.json({ sessions });
  }

  function remove(req, res) {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({ error: 'Invalid journal entry identifier.' });
      return;
    }
    db.deleteJournalEntry(req.user.id, id);
    res.status(204).end();
  }

  function wipe(req, res) {
    db.wipeJournalEntries(req.user.id);
    res.status(204).end();
  }

  return { list, upsert, sync, remove, wipe };
}
