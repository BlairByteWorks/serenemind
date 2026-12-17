import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createTherapyEngine } from '@serenemind/model';
import { loadServerConfig } from './config/env.js';
import { createDatabase } from './storage/database.js';
import { createSessionStore } from './storage/sessionStore.js';
import { securityMiddleware } from './middleware/security.js';
import { privacyLogger } from './middleware/sanitize.js';
import { attachAuth, requireAuth } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';
import { createAuthController } from './controllers/auth.controller.js';
import { createJournalController } from './controllers/journal.controller.js';
import { createSessionController } from './controllers/session.controller.js';
import { createChatController } from './controllers/chat.controller.js';
import { createHealthRoutes } from './routes/health.routes.js';
import { createAuthRoutes } from './routes/auth.routes.js';
import { createJournalRoutes } from './routes/journal.routes.js';
import { createSessionRoutes } from './routes/session.routes.js';
import { createChatRoutes } from './routes/chat.routes.js';

const envPath = fileURLToPath(new URL('../../.env', import.meta.url));
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile(envPath);
  } catch {
    // ignore malformed or unreadable .env file
  }
}

export function createServerApp(overrides = {}) {
  const config = loadServerConfig(overrides.env || process.env);
  const therapyEngine =
    overrides.therapyEngine || createTherapyEngine({ env: overrides.env || process.env });
  const db = createDatabase({
    dbPath: config.dbPath,
    encryptionKey: config.encryptionKey,
  });
  const sessionStore = createSessionStore({
    encryptionKey: config.encryptionKey,
    ttlMs: config.sessionTtlMs,
  });

  const app = express();
  app.disable('x-powered-by');
  app.use(securityMiddleware({ allowedOrigin: config.allowedOrigin }));
  app.use(express.json({ limit: '128kb' }));
  app.use(privacyLogger);
  app.use(attachAuth({ db }));

  const authController = createAuthController({
    db,
    authSessionTtlMs: config.authSessionTtlMs,
    isProduction: config.isProduction,
  });
  const journalController = createJournalController({ db });
  const sessionController = createSessionController({ sessionStore });
  const chatController = createChatController({ therapyEngine, sessionStore });

  app.use('/api', createHealthRoutes({ therapyEngine }));
  app.use('/api', createAuthRoutes({ authController, requireAuth }));
  app.use('/api', createJournalRoutes({ journalController, requireAuth }));
  app.use('/api', createSessionRoutes({ sessionController }));
  app.use('/api', createChatRoutes({ chatController }));

  app.use((_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });
  app.use(errorHandler);

  return { app, config, therapyEngine, db };
}

const isDirectRun =
  typeof process.argv[1] === 'string' && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'));

if (isDirectRun) {
  const { app, config, therapyEngine, db } = createServerApp();
  const server = app.listen(config.port, config.host, () => {
    const status = therapyEngine.getStatus();
    process.stdout.write(
      `[serenemind-server] listening on http://${config.host}:${config.port} (provider=${status.provider}, model=${status.model})\n`
    );
  });

  const shutdown = () => {
    server.close(() => {
      db.close();
      process.exit(0);
    });
    setTimeout(() => {
      db.close();
      process.exit(0);
    }, 3000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}
