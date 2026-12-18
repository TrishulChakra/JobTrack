
function errorHandler(error, req, res, next) {
  console.error(error);

  // Invalid MongoDB document data
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(error.errors).map((item) => item.message),
    });
  }

  // Invalid MongoDB ID
  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid application ID',
    });
  }

  // Invalid JSON request body
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request body',
    });
  }

  // Other server errors
  return res.status(error.status || 500).json({
    success: false,
    message:
      error.status && error.status < 500
        ? error.message
        : 'Internal server error',
  });
}

module.exports = errorHandler;
