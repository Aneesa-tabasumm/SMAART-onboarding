const logger = require('../utils/logger');
const { error } = require('../utils/apiResponse');

// Centralized error handler — must be registered last in app.js
function errorHandler(err, req, res, next) {
  logger.error(err);

  if (err.code === 'ER_DUP_ENTRY') {
    return error(res, 409, 'A record with these unique values already exists.');
  }
  if (err.code && err.code.startsWith('ER_NO_REFERENCED_ROW')) {
    return error(res, 400, 'Referenced record does not exist.');
  }
  if (err.type === 'entity.too.large' || err.code === 'LIMIT_FILE_SIZE') {
    return error(res, 413, 'Uploaded file is too large.');
  }

  const status = err.status || 500;
  const message = err.expose ? err.message : 'Internal server error.';
  return error(res, status, message);
}

function notFoundHandler(req, res) {
  return error(res, 404, `Route ${req.method} ${req.originalUrl} not found.`);
}

module.exports = { errorHandler, notFoundHandler };
