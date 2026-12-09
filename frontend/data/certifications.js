// Certifications: Strapi collection "certification".
// Legacy note (legacy/index.html CERTS): DEMO DATA. Replace with the client's certificates from the CMS.
import 'server-only';

export const certifications = [
  {
    id: 1,
    name: 'LEED Gold',
    short: 'LEED',
    logo: { url: 'images/certs/leed-gold.webp', alt: 'LEED Gold' },
    issuer: 'U.S. Green Building Council',
    category: 'Green building',
    validUntil: '30 Jun 2028',
    colors: ['#8A6A1F', '#D9BE72'],
  },
  {
    id: 2,
    name: 'amfori BSCI',
    short: 'BSCI',
    logo: { url: 'images/certs/bsci.webp', alt: 'amfori BSCI' },
    issuer: 'amfori',
    category: 'Social compliance',
    validUntil: '18 Nov 2026',
    colors: ['#4A4F55', '#A9AEB4'],
    renewing: true,
  },
  {
    id: 3,
    name: 'Sedex Member (SMETA)',
    short: 'Sedex',
    logo: { url: 'images/certs/sedex.webp', alt: 'Sedex Member (SMETA)' },
    issuer: 'Sedex',
    category: 'Ethical trade',
    validUntil: '27 Feb 2027',
    colors: ['#3B3B3B', '#D8175B'],
  },
  {
    id: 4,
    name: 'RSC Building Safety',
    short: 'RSC',
    logo: { url: 'images/certs/rsc.webp', alt: 'RSC Building Safety' },
    issuer: 'RMG Sustainability Council',
    category: 'Workplace safety',
    validUntil: '20 Jul 2027',
    colors: ['#1E8C45', '#8FD0A6'],
  },
  {
    id: 5,
    name: 'ISO 9001:2015',
    short: 'ISO 9001',
    logo: { url: 'images/certs/iso-9001.webp', alt: 'ISO 9001:2015' },
    issuer: 'International Organization for Standardization',
    category: 'Quality management',
    validUntil: '12 Aug 2028',
    colors: ['#1C4F9C', '#8CA9DB'],
  },
  {
    id: 6,
    name: 'OEKO-TEX® Standard 100',
    short: 'OEKO-TEX',
    logo: { url: 'images/certs/oeko-tex-100.webp', alt: 'OEKO-TEX® Standard 100' },
    issuer: 'OEKO-TEX Association',
    category: 'Product safety',
    validUntil: '14 Mar 2027',
    colors: ['#2F6B5A', '#E9A23B'],
  },
  {
    id: 7,
    name: 'WRAP Certification',
    short: 'WRAP',
    logo: { url: 'images/certs/wrap.webp', alt: 'WRAP Certification' },
    issuer: 'Worldwide Responsible Accredited Production',
    category: 'Social compliance',
    validUntil: '02 May 2027',
    colors: ['#8A6A2F', '#1F4E8C'],
  },
];

export const certificationsIntro = {
  title: 'Compliance you can verify',
  lead: 'Struggle Style is committed to responsible manufacturing and fully compliant with the leading certification bodies. We are transparent about our social and safety practices, and open to any further audits your brand requires.',
  ariaLabel: 'Certifications',
};
