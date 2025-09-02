export function notFound(_req, res) {
  res.status(404).json({ error: 'NotFound' });
}

export function errorHandler(err, _req, res, _next) {
  console.error('[error]', err);
  res.status(500).json({ error: 'ServerError' });
}
