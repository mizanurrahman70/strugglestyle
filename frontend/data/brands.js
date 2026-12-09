// Brands we produce for: Strapi collection "brand", plus the market filter ("market").
// Legacy: BRANDS in legacy/index.html. Logos 1–12 were hot-linked from the live site and are now
// local (public/images/brands/, user decision); the rest were already local (images/buyers/).
// Legacy note: display each logo only with that brand's written permission.
import 'server-only';

const logo = (url, name) => ({ url, alt: name });

export const brands = [
  { id: 1, name: 'H&M', market: 'eu', logo: logo('images/brands/hm.png', 'H&M') },
  { id: 2, name: 'La Senza', market: 'ca', logo: logo('images/brands/la-senza.png', 'La Senza') },
  { id: 3, name: 'Etam', market: 'eu', logo: logo('images/brands/etam.png', 'Etam') },
  { id: 4, name: 'Gisela', market: 'eu', logo: logo('images/brands/gisela.png', 'Gisela') },
  { id: 5, name: 'ICA', market: 'eu', logo: logo('images/brands/ica.png', 'ICA') },
  { id: 6, name: "Women'secret", market: 'eu', logo: logo('images/brands/womensecret.png', "Women'secret") },
  { id: 7, name: 'HEMA', market: 'eu', logo: logo('images/brands/hema.png', 'HEMA') },
  { id: 8, name: 'Sielei', market: 'eu', logo: logo('images/brands/sielei.png', 'Sielei') },
  { id: 9, name: 'TenCate', market: 'eu', logo: logo('images/brands/tencate.png', 'TenCate') },
  { id: 10, name: 'Triumph', market: 'eu', logo: logo('images/brands/triumph.png', 'Triumph') },
  { id: 11, name: 'U.S. Polo Assn.', market: 'us', logo: logo('images/brands/us-polo-assn.jpg', 'U.S. Polo Assn.') },
  { id: 12, name: 'Diesel', market: 'eu', logo: logo('images/brands/diesel.png', 'Diesel') },
  // Major buyers (already local in legacy)
  { id: 13, name: 'Gémo', market: 'eu', logo: logo('images/buyers/gemo.png', 'Gémo') },
  {
    id: 14,
    name: 'JD Williams, N Brown Group',
    market: 'gb',
    logo: logo('images/buyers/jd-williams.png', 'JD Williams, N Brown Group'),
  },
  { id: 15, name: 'Bluenotes', market: 'ca', logo: logo('images/buyers/bluenotes.png', 'Bluenotes') },
  { id: 16, name: 'Cencosud', market: 'latam', logo: logo('images/buyers/cencosud.png', 'Cencosud') },
  { id: 17, name: 'Ardene', market: 'ca', logo: logo('images/buyers/ardene.png', 'Ardene') },
  { id: 18, name: 'Ben Sherman', market: 'gb', logo: logo('images/buyers/ben-sherman.png', 'Ben Sherman') },
  { id: 19, name: 'Renner', market: 'latam', logo: logo('images/buyers/renner.png', 'Renner') },
  { id: 20, name: 'Next', market: 'gb', logo: logo('images/buyers/next.png', 'Next') },
];

// Market pills, in legacy order. Flags were hot-linked from flagcdn.com; now local (images/flags/).
export const markets = [
  { id: 'all', label: 'All markets', flags: ['us', 'ca', 'eu'] },
  { id: 'us', label: 'United States', flags: ['us'] },
  { id: 'ca', label: 'Canada', flags: ['ca'] },
  { id: 'gb', label: 'United Kingdom', flags: ['gb'] },
  { id: 'eu', label: 'European Union', flags: ['eu'] },
  { id: 'latam', label: 'Latin America', flags: ['cl', 'br'], flagsTitle: 'Chile, Brazil' },
];

export const reachIntro = {
  title: 'Trusted by brands worldwide',
  lead: 'We produce for brands and retailers in North America, Europe and Latin America.',
  empty: 'No logos listed for this market yet.',
  ariaLabel: 'Brands and licenses',
};
