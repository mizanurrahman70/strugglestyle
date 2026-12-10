// requireAdmin, CSRF and origin checks and login rate limiting (spec admin-auth, design D8).
import { timingSafeEqual } from 'node:crypto';
import { ipKeyGenerator, rateLimit } from 'express-rate-limit';
import { COOKIES } from './auth.cookies.js';
import { HttpError } from '#common/errors/http-error.js';
import { originOf, SAFE_METHODS } from '#common/utils/origin.js';

/** Sets `req.admin` from the access-token cookie, or answers 401. */
export function requireAdmin(auth) {
  return async (req, _res, next) => {
    const admin = await auth.authenticate(req.cookies?.[COOKIES.access]);
    if (!admin) return next(new HttpError(401, 'unauthorized', 'Sign in to continue'));
    req.admin = admin;
    next();
  };
}

/** Cookie-authenticated writes must come from an allowed origin (Origin, or Referer when there is none). */
export function requireAllowedOrigin(config) {
  return (req, _res, next) => {
    if (SAFE_METHODS.has(req.method)) return next();
    const origin = req.get('origin') ? originOf(req.get('origin')) : originOf(req.get('referer') ?? '');
    if (!origin || !config.allowedOrigins.includes(origin)) return next(new HttpError(403, 'bad_origin', 'Request origin is not allowed'));
    next();
  };
}

const sameValue = (a, b) =>
  typeof a === 'string' &&
  typeof b === 'string' &&
  a.length === b.length &&
  a.length > 0 &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Double-submit CSRF: the `X-CSRF-Token` header must equal the `ss_csrf` cookie. Also checks the origin. */
export function requireCsrf(config) {
  const origin = requireAllowedOrigin(config);
  return (req, res, next) => {
    if (SAFE_METHODS.has(req.method)) return next();
    origin(req, res, (err) => {
      if (err) return next(err);
      if (!sameValue(req.cookies?.[COOKIES.csrf], req.get('x-csrf-token')))
        return next(new HttpError(403, 'bad_csrf', 'Missing or wrong CSRF token'));
      next();
    });
  };
}

/** 5 failed logins per 15 minutes per IP address and per username; successful logins do not count. */
export function loginRateLimits({ limit = 5, windowMs = 15 * 60 * 1000 } = {}) {
  const tooMany = (_req, _res, next) => next(new HttpError(429, 'too_many_attempts', 'Too many failed sign-in attempts. Try again later.'));
  const base = {
    windowMs,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    handler: tooMany,
    validate: false,
  };
  const byIp = rateLimit({ ...base, keyGenerator: (req) => ipKeyGenerator(req.ip ?? '') });
  const byUsername = rateLimit({
    ...base,
    keyGenerator: (req) => `u:${typeof req.body?.username === 'string' ? req.body.username.trim().toLowerCase() : ''}`,
  });
  return [byIp, byUsername];
}
