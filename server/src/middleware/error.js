// 404 and central error handling (design D8). Every error answers as JSON `{ error: { code, message, details? } }`.
// Internal errors never reveal their message or stack in production.
import { HttpError } from '../lib/http-error.js';

export function notFound(req, _res, next) {
  next(new HttpError(404, 'not_found', `No route for ${req.method} ${req.path}`));
}

// Errors raised by express.json() carry a `type` and a 4xx `status`.
const BODY_ERRORS = {
  'entity.too.large': [413, 'payload_too_large', 'Request body is too large'],
  'entity.parse.failed': [400, 'invalid_json', 'Request body is not valid JSON'],
  'encoding.unsupported': [415, 'unsupported_encoding', 'Unsupported content encoding'],
};

/** @param {{ isProduction: boolean }} config */
export function errorHandler(config, log = console) {
  // Express recognises an error handler by its four parameters.
  // eslint-disable-next-line no-unused-vars
  return (err, req, res, _next) => {
    let status;
    let body;
    if (err instanceof HttpError) {
      status = err.status;
      body = { code: err.code, message: err.message, ...(err.details !== undefined && { details: err.details }) };
    } else if (BODY_ERRORS[err?.type]) {
      const [s, code, message] = BODY_ERRORS[err.type];
      status = s;
      body = { code, message };
    } else {
      status = 500;
      body = { code: 'internal_error', message: 'Something went wrong' };
      if (!config.isProduction) body.debug = { message: err?.message, stack: err?.stack };
    }
    if (status >= 500) log.error(`[${req.method} ${req.originalUrl}]`, err);
    if (res.headersSent) return;
    res.status(status).json({ error: body });
  };
}
