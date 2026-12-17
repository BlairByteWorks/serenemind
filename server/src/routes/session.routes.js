import { Router } from 'express';

export function createSessionRoutes({ sessionController }) {
  const router = Router();

  router.post('/sessions', sessionController.create);
  router.get('/sessions/:id', sessionController.get);
  router.delete('/sessions/:id', sessionController.remove);

  return router;
}
