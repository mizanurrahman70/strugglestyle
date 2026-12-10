import { registry } from '@strugglestyle/sections';
import { getLookbook } from '@/services/products';
import { LookRing } from './LookRing';

// The lookbook section (server shell): hands the looks and the section's words to the client ring. The CMS page
// passes both; the local-data fallback page (LegacyProducts) passes neither, so the looks come from data/lookbook.js
// and the words from the section's defaults.
// Lookbook classes (legacy 4c: .lookbook-sec, .lb-*, .ring, .look, .inlook, .pieces, .il-facts).
// Only the ≤700px-tall tier of the panel is live in legacy: its ≤820 block sits before the base .inlook/.pieces/
// .ring-ui rules in the source, so those later base rules win and the 820 tier never shows. It is not ported.
// Exception: the button padding (.inlook .btn) has higher specificity, so its 820 and 700 values are live.
export async function Lookbook({ looks, ...props }) {
  const content = { ...registry.get('lookbook').defaults(), ...props };
  const items = looks ?? (await getLookbook());
  // No looks yet (the collection is empty or not seeded): nothing to turn, so show no ring instead of crashing.
  if (items.length === 0) return null;
  return (
    <section id="lookbook" className={`lookbook-sec ${'scroll-mt-0 border-t border-border p-0 gt-1180:snap-start'}`}>
      <h1 className="sr-only">{content.heading}</h1>
      <LookRing looks={items} ring={content.ring} panel={content.panel} />
    </section>
  );
}
