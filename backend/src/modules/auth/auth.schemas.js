import { z } from 'zod';

const text = z.string().optional().catch(undefined);

/**
 * POST /auth/login. A body that is not an object counts as empty, and a field that is not a string counts as missing, so
 * every bad login is answered by the service with the same generic 401 and never leaks which field was wrong.
 */
export const loginBody = z.preprocess(
  (body) => (body && typeof body === 'object' && !Array.isArray(body) ? body : {}),
  z.object({ username: text, password: text }),
);
