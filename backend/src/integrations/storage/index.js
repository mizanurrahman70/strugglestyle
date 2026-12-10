// Chooses the storage driver from STORAGE_DRIVER. A driver implements { put, delete, urlFor } and may expose
// an Express `handler` that serves its files.
import { createLocalStorage } from '#integrations/storage/local.js';

export function createStorage(config) {
  switch (config.storageDriver) {
    case 'local':
      return createLocalStorage({ dir: config.uploadsDir });
    case 's3':
      // Planned (design D11). Failing at startup beats failing on the first upload.
      throw new Error('STORAGE_DRIVER=s3 is not implemented yet. Use STORAGE_DRIVER=local.');
    default:
      throw new Error(`Unknown STORAGE_DRIVER "${config.storageDriver}"`);
  }
}
