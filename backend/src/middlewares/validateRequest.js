const { validationResult } = require('express-validator');
const { error } = require('../utils/apiResponse');

// Run after express-validator chains; short-circuits with 422 on failure.
function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return error(res, 422, 'Validation failed.', result.array());
  }
  return next();
}

module.exports = validateRequest;
