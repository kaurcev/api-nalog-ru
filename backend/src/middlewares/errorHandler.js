function errorHandler(err, req, res, next) {
  console.error('[API Error]:', err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: false,
    message: err.message || 'Внутренняя ошибка сервера'
  });
}

module.exports = errorHandler;
