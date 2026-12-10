import { getLookbook } from '@/services/products';
import { LookRing } from './LookRing';

// The lookbook section (server shell): fetches the looks and hands them to the client ring.
// Lookbook classes (legacy 4c: .lookbook-sec, .lb-*, .ring, .look, .inlook, .pieces, .il-facts).
// Only the ≤700px-tall tier of the panel is live in legacy: its ≤820 block sits before the base .inlook/.pieces/
// .ring-ui rules in the source, so those later base rules win and the 820 tier never shows. It is not ported.
// Exception: the button padding (.inlook .btn) has higher specificity, so its 820 and 700 values are live.
export async function Lookbook({ heading = 'Lookbook' }) {
  const looks = await getLookbook();
  return (
    <section id="lookbook" className={`lookbook-sec ${'scroll-mt-0 border-t border-border p-0 gt-1180:snap-start'}`}>
      <h1 className="sr-only">{heading}</h1>
      <LookRing looks={looks} />
    </section>
  );
}
