// Keeps NoSQL operator injection out: no `$` or `.` in field names of the body or the query.
import { HttpError } from '#common/errors/http-error.js';

/** Rejects JSON bodies and queries with keys that start with `$` or contain `.` (NoSQL operator injection). */
export function rejectUnsafeKeys() {
  const unsafe = (value, depth = 0) => {
    if (!value || typeof value !== 'object' || depth > 50) return false;
    return Object.entries(value).some(([k, v]) => k.startsWith('$') || k.includes('.') || unsafe(v, depth + 1));
  };
  return (req, _res, next) => {
    if (unsafe(req.body) || unsafe(req.query))
      return next(new HttpError(400, 'invalid_keys', 'Field names must not start with "$" or contain "."'));
    next();
  };
}
