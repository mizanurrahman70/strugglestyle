// /auth: login, refresh, logout and who-am-I (spec admin-auth). There is no sign-up route.
import { Router } from 'express';
import { clearSessionCookies, COOKIES, setSessionCookies } from '../lib/cookies.js';
import { HttpError } from '#common/errors/http-error.js';
import { loginRateLimits, requireAdmin, requireAllowedOrigin } from '../middleware/auth.js';

export function authRouter({ auth, config, rateLimit }) {
  const router = Router();
  router.use(requireAllowedOrigin(config));

  router.post('/login', ...loginRateLimits(rateLimit), async (req, res) => {
    const { username, password } = req.body ?? {};
    const session = await auth.login(username, password);
    setSessionCookies(res, config, session);
    res.json({ admin: session.admin });
  });

  router.post('/refresh', async (req, res) => {
    try {
      const session = await auth.refresh(req.cookies?.[COOKIES.refresh]);
      setSessionCookies(res, config, session);
      res.json({ admin: session.admin });
    } catch (err) {
      if (err instanceof HttpError) clearSessionCookies(res, config);
      throw err;
    }
  });

  router.post('/logout', async (req, res) => {
    await auth.logout(req.cookies?.[COOKIES.refresh]);
    clearSessionCookies(res, config);
    res.json({ ok: true });
  });

  router.get('/me', requireAdmin(auth), (req, res) => res.json({ admin: req.admin }));
  return router;
}
