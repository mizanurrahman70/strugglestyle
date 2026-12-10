// A minimal cookie jar around fetch, so tests can sign in and send the cookies, CSRF header and Origin like the site does.
export const ORIGIN = 'http://localhost:3000';

/** Minimal cookie jar around fetch: keeps Set-Cookie values and sends them back. */
export function client(srv) {
  const jar = new Map();
  const attrs = [];
  const api = {
    jar,
    attrs,
    async call(path, { method = 'GET', body, headers = {}, origin = ORIGIN, csrf = true } = {}) {
      const h = { ...headers };
      if (body !== undefined) h['content-type'] = 'application/json';
      if (origin) h.origin = origin;
      if (jar.size) h.cookie = [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
      if (csrf && jar.has('ss_csrf') && method !== 'GET') h['x-csrf-token'] = jar.get('ss_csrf');
      const res = await srv.request(path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
      for (const line of res.headers.getSetCookie()) {
        const [pair, ...flags] = line.split('; ');
        const [name, ...v] = pair.split('=');
        const value = v.join('=');
        attrs.push({ name, value, flags: flags.map((f) => f.toLowerCase()) });
        if (value === '' || flags.some((f) => /^expires=thu, 01 jan 1970/i.test(f))) jar.delete(name);
        else jar.set(name, value);
      }
      return res;
    },
  };
  return api;
}
