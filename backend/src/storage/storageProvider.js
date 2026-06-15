/**
 * Storage provider interface. Swap localStorageProvider for an
 * s3StorageProvider later without touching controllers/services —
 * they only depend on this interface.
 *
 * Implementations must provide:
 *   getUrl(filePath) => string (URL or path the client can use to fetch the file)
 *   delete(filePath) => Promise<void>
 */
module.exports = require('./localStorageProvider');
