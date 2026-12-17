import { Router } from 'express';

export function createHealthRoutes({ therapyEngine }) {
  const router = Router();

  router.get('/health', (_req, res) => {
    const status = therapyEngine.getStatus();
    res.json({
      ok: true,
      service: 'serenemind-server',
      timestamp: new Date().toISOString(),
      engine: status,
    });
  });

  return router;
}
