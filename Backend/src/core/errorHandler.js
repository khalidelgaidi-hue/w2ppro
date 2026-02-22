module.exports = (err, req, res, next) => {
  console.error('🔥 Error:', {
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method
  });

  const status = err.status || 500;

  res.status(status).json({
    ok: false,
    error: err.message || 'Internal server error'
  });
};
