// /auth: login, refresh, logout and who-am-I (spec admin-auth). There is no sign-up route.
import { Router } from 'express';
import { validate } from '#common/middleware/validate.js';
import { createAuthController } from './auth.controller.js';
import { loginRateLimits, requireAdmin, requireAllowedOrigin } from './auth.middleware.js';
import { loginBody } from './auth.schemas.js';

export function createAuthRouter({ auth, config, rateLimit }) {
  const router = Router();
  const c = createAuthController({ auth, config });
  router.use(requireAllowedOrigin(config));

  // The rate limit counts attempts by username, so it runs before the body is parsed into its final shape.
  router.post('/login', ...loginRateLimits(rateLimit), validate({ body: loginBody }), c.login);
  router.post('/refresh', c.refresh);
  router.post('/logout', c.logout);
  router.get('/me', requireAdmin(auth), c.me);
  return router;
}
