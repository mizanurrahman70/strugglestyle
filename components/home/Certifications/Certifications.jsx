import { getCertifications, getCertificationsIntro } from '@/services/catalog';
import { CertMarquee } from './CertMarquee';

// "Compliance you can verify": intro plus the certificate logo marquee. An async server section: Home
// wraps it in Suspense and an error boundary so slow or failed data never blocks the page.
// (Content is DEMO DATA, see data/certifications.js.)
// Certifications band (legacy .certs-sec, .cert-intro, .cert-marquee). The marquee reuses the brand
// marquee rules (same rows, tiles and animation); only its top margin and the tile size on short
// screens differ.
export async function Certifications() {
  const [intro, certs] = await Promise.all([getCertificationsIntro(), getCertifications()]);
  return (
    <section
      className="flex min-h-[calc(100svh-84px)] flex-col justify-center bg-soft py-[clamp(40px,8vh,96px)]"
      id="certifications"
    >
      <div className="wrap">
        <div className="mx-auto mb-[clamp(24px,5vh,48px)] max-w-[920px] rv text-center">
          <h2 className="mb-[clamp(10px,2vh,18px)] text-[clamp(28px,min(4vw,7vh),48px)]">{intro.title}</h2>
          <p className="lead mx-auto max-w-[900px] text-[clamp(15px,min(1.3vw,2.4vh),17.5px)] leading-[1.6] text-balance">
            {intro.lead}
          </p>
        </div>
      </div>
      <CertMarquee certs={certs} label={intro.ariaLabel} />
    </section>
  );
}
