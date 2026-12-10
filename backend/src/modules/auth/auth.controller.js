// Login, refresh, logout and who-am-I. Sets and clears the session cookies; the rules live in the auth service.
import { HttpError } from '#common/errors/http-error.js';
import { clearSessionCookies, COOKIES, setSessionCookies } from './auth.cookies.js';

/** @param {{ auth: ReturnType<import('./auth.service.js').createAuthService>, config: object }} deps */
export function createAuthController({ auth, config }) {
  return {
    login: async (req, res) => {
      const { username, password } = req.body;
      const session = await auth.login(username, password);
      setSessionCookies(res, config, session);
      res.json({ admin: session.admin });
    },

    refresh: async (req, res) => {
      try {
        const session = await auth.refresh(req.cookies?.[COOKIES.refresh]);
        setSessionCookies(res, config, session);
        res.json({ admin: session.admin });
      } catch (err) {
        if (err instanceof HttpError) clearSessionCookies(res, config);
        throw err;
      }
    },

    logout: async (req, res) => {
      await auth.logout(req.cookies?.[COOKIES.refresh]);
      clearSessionCookies(res, config);
      res.json({ ok: true });
    },

    me: (req, res) => res.json({ admin: req.admin }),
  };
}
