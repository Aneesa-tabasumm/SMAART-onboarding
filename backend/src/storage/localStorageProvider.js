const fs = require('fs');
const path = require('path');
const config = require('../config/env');

const uploadRoot = path.resolve(config.upload.dir);

function getUrl(filePath) {
  // Served statically from /uploads (see app.js). filePath is relative to uploadRoot.
  return `/uploads/${filePath.replace(/\\/g, '/')}`;
}

async function remove(filePath) {
  const full = path.join(uploadRoot, filePath);
  if (fs.existsSync(full)) {
    await fs.promises.unlink(full);
  }
}

module.exports = { getUrl, remove };
