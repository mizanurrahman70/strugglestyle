import { getCertifications, getCertificationsIntro } from '@/services/catalog';
import { CertMarquee } from './CertMarquee';
import { certClasses as c } from './classes';

// "Compliance you can verify": intro plus the certificate logo marquee. An async server section: Home
// wraps it in Suspense and an error boundary so slow or failed data never blocks the page.
// (Content is DEMO DATA, see data/certifications.js.)
export async function Certifications() {
  const [intro, certs] = await Promise.all([getCertificationsIntro(), getCertifications()]);
  return (
    <section className={c.section} id="certifications">
      <div className="wrap">
        <div className={c.intro}>
          <h2 className={c.title}>{intro.title}</h2>
          <p className={c.lead}>{intro.lead}</p>
        </div>
      </div>
      <CertMarquee certs={certs} label={intro.ariaLabel} />
    </section>
  );
}
