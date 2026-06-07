const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  let statusCode = err.statusCode || res.statusCode;
  if (statusCode === 200 || !statusCode) {
    statusCode = 500;
  }

  // Mongoose Bad ObjectId CastError
  if (err.name === 'CastError') {
    error.message = `Resource not found with ID of ${err.value}`;
    statusCode = 404;
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error.message = `Duplicate field value entered for: ${field}. Please use another value.`;
    statusCode = 400;
  }

  // Mongoose Validation Errors
  if (err.name === 'ValidationError') {
    error.message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
    statusCode = 400;
  }

  // Log to console in development environment (use warning for 404s to avoid excessive console noise)
  if (process.env.NODE_ENV === 'development') {
    if (statusCode === 404) {
      console.warn(`⚠️  404 Not Found: ${req.method} ${req.originalUrl} - ${error.message}`);
    } else {
      console.error('💥 Error Stack:', err);
    }
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

export default errorHandler;
