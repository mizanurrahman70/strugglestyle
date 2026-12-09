// Quote submission: the one function the form calls (spec: quote-request, "Backend-ready submission
// seam"). Today it opens the visitor's email app. Later it becomes a server action or an API call
// with the same `request`, so the form's fields, prefill and validation don't change.
// Not server-only: the client form imports it.
import { buildMailto } from '../../components/quote/utils.js';

// request: { to, fields, categories, files, builder } (see buildMailto). Resolves { ok: true }.
export async function submitQuote(request) {
  window.location.href = buildMailto(request);
  return { ok: true };
}
