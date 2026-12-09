import { getCertifications, getCertificationsIntro } from '@/services/catalog';
import { CertificationsView } from './Certifications';

// Reads the current content layer (Strapi or data/*.js). Removed with the old services at cut-over (task 11.4).
export async function Certifications() {
  const [intro, certs] = await Promise.all([getCertificationsIntro(), getCertifications()]);
  return <CertificationsView intro={intro} certs={certs} />;
}
