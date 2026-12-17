import { Router } from 'express';
import { createRateLimiter } from '../middleware/rateLimit.js';

export function createChatRoutes({ chatController }) {
  const router = Router();
  const chatLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 45 });

  router.post('/chat/stream', chatLimiter, chatController.stream);
  router.post('/chat/summary', chatLimiter, chatController.summarize);

  return router;
}
