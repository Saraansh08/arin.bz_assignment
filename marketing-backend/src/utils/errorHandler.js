export function notFound(req, res, next) {
    res.status(404).json({ message: 'Route not found' });
  }
  
  export function errorHandler(err, req, res, next) {
    // eslint-disable-next-line no-console
    console.error(err);
    const status = err.status || 500;
    const payload = { message: err.message || 'Internal Server Error' };
    if (process.env.NODE_ENV !== 'production' && err.stack) payload.stack = err.stack;
    res.status(status).json(payload);
  }