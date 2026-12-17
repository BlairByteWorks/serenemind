import { Router } from 'express';

export function createJournalRoutes({ journalController, requireAuth }) {
  const router = Router();

  router.get('/journal', requireAuth, journalController.list);
  router.post('/journal/sync', requireAuth, journalController.sync);
  router.put('/journal/:id', requireAuth, journalController.upsert);
  router.delete('/journal/:id', requireAuth, journalController.remove);
  router.delete('/journal', requireAuth, journalController.wipe);

  return router;
}
