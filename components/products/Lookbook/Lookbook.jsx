import { getLookbook } from '@/services/products';
import { LookRing } from './LookRing';
import { lookbookClasses as c } from './classes';

// The lookbook section (server shell): fetches the looks and hands them to the client ring.
export async function Lookbook() {
  const looks = await getLookbook();
  return (
    <section id="lookbook" className={`lookbook-sec ${c.section}`}>
      <h1 className={c.srOnly}>Lookbook</h1>
      <LookRing looks={looks} />
    </section>
  );
}
