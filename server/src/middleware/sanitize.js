/**
 * Privacy-preserving request logger: records method, route, status, and duration
 * without ever logging patient messages, session transcripts, or headers.
 */
export function privacyLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    if (req.path.startsWith('/api/')) {
      process.stdout.write(`[serenemind-api] ${req.method} ${req.path} ${res.statusCode} ${ms}ms\n`);
    }
  });
  next();
}
