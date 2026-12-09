import { cta, intro, media, one } from '../cms/normalize.js';

// Sustainability Page -> { intro, sections, cta }. Section keys, anchors and the soft/flip flags are
// presentation, so they come from code (`local.sustainabilitySections`, matched by position).
export function normalizeSustainability(res, local) {
  const p = one(res);
  const base = local.sustainabilitySections;
  return {
    intro: {
      ...intro(p),
      focus: (p.focusLinks ?? []).map((f) => ({ href: `#${f.anchor}`, icon: f.icon, title: f.title, text: f.text })),
    },
    sections: (p.sections ?? []).map((s, i) => ({
      ...(base[i] ?? { key: `section-${i + 1}`, anchor: null, soft: false, flip: false }),
      title: s.title,
      intro: s.intro,
      more: String(s.more ?? '').split(/\n{2,}/).map((t) => t.trim()).filter(Boolean),
      checks: (s.checks ?? []).map(({ bold, text }) => [bold, text]),
      image: { ...media(s.image), alt: s.imageAlt ?? media(s.image).alt },
    })),
    cta: cta(p.cta),
  };
}
