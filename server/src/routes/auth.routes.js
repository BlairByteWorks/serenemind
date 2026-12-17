import { Router } from 'express';
import { createRateLimiter } from '../middleware/rateLimit.js';

export function createAuthRoutes({ authController, requireAuth }) {
  const router = Router();
  const authLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 20 });

  router.post('/auth/signup', authLimiter, authController.signUp);
  router.post('/auth/signin', authLimiter, authController.signIn);
  router.post('/auth/signout', authController.signOut);
  router.get('/auth/me', authController.me);
  router.delete('/auth/account', requireAuth, authController.deleteAccount);

  return router;
}
