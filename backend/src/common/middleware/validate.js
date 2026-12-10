// Request-shape validation with zod. On success the parsed values replace req.body / req.params / req.query;
// on failure the request is answered 400 `invalid_request` with the first issue's message and every issue in `details`.
import { HttpError } from '#common/errors/http-error.js';

const PARTS = ['params', 'query', 'body'];

// Express 5 defines `req.query` as a getter on the prototype, so it is replaced with an own property.
const assign = (req, part, value) => Object.defineProperty(req, part, { value, writable: true, configurable: true, enumerable: true });

/**
 * @param {{ body?: import('zod').ZodType, params?: import('zod').ZodType, query?: import('zod').ZodType }} schemas
 * @returns {import('express').RequestHandler}
 */
export function validate(schemas) {
  return (req, _res, next) => {
    const parsed = {};
    for (const part of PARTS) {
      const schema = schemas[part];
      if (!schema) continue;
      const result = schema.safeParse(req[part] ?? {});
      if (!result.success) {
        const issues = result.error.issues.map(({ path, message }) => ({ path: path.join('.'), message }));
        return next(new HttpError(400, 'invalid_request', issues[0].message, { issues }));
      }
      parsed[part] = result.data;
    }
    for (const [part, value] of Object.entries(parsed)) assign(req, part, value);
    next();
  };
}
