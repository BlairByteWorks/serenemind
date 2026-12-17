export function errorHandler(err, _req, res, _next) {
  const status = err?.statusCode || 500;
  const message =
    status < 500 && err?.message
      ? err.message
      : 'Something went wrong while processing your request.';

  if (!res.headersSent) {
    res.status(status).json({ error: message });
  }
}
