exports.globalErrorHandler = (error, req, res, next) => {
  const status = error.ststusCode || 500;
  return res.status(status).json({
    message: error.message,
    status: error.status,
    statusCode: error.statusCode,
    isOperationalError: error.isOperationalError,
    data: error.data,
    TraceStack: error.stack,
  });
};
