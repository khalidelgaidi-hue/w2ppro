module.exports = (req, res, next) => {
  const start = Date.now();

  // Kör när svaret är klart
  res.on('finish', () => {
    const duration = Date.now() - start;

    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ` +
      `→ ${res.statusCode} (${duration}ms)`
    );
  });

  next();
};
