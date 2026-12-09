// Helpers shared by the Strapi normalizers. Normalizers are pure: Strapi 5 response in, the site's
// existing data shape out (see services/README.md). Strapi sends null for empty fields.
import { toMedia } from '../../utils/media.js';

export const rows = (res) => res?.data ?? [];
export const one = (res) => {
  if (!res?.data) throw new Error('empty Strapi response');
  return res.data;
};
export const lines = (s) => (s ? String(s).split('\n').map((l) => l.trim()).filter(Boolean) : []);
export const media = (m, alt) => toMedia(m, alt);
export const link = (l) => ({ label: l.label, href: l.href });
export const intro = (i) => ({ title: i.title, lead: i.lead });
export const cta = (c) => ({ title: c.title, text: c.text, button: c.button, href: c.href });
export const seo = (s) => ({ title: s?.metaTitle ?? null, description: s?.metaDescription ?? null });
export const withId = (row, extra) => ({ id: row.id, ...extra });
export const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

// rich-title { title, emphasis } -> [{ text, em? }] (design D3). Plain single part when the emphasis is not found.
export function richParts({ title, emphasis } = {}) {
  const t = title ?? '';
  const i = emphasis ? t.indexOf(emphasis) : -1;
  if (i < 0) return [{ text: t }];
  return [
    ...(i > 0 ? [{ text: t.slice(0, i) }] : []),
    { text: emphasis, em: true },
    ...(i + emphasis.length < t.length ? [{ text: t.slice(i + emphasis.length) }] : []),
  ];
}
