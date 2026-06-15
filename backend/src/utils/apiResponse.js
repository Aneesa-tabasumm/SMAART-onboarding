// Centralized response shape so frontend can rely on a consistent envelope.
function success(res, data, meta = undefined, status = 200) {
  return res.status(status).json({ success: true, data, meta });
}

function created(res, data) {
  return success(res, data, undefined, 201);
}

function error(res, status, message, details = undefined) {
  return res.status(status).json({ success: false, error: { message, details } });
}

module.exports = { success, created, error };
