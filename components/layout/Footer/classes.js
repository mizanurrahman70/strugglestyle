// Footer classes, translated from the legacy footer CSS (styles/VARIANTS.md "Footer variants").
// Variants: base (Manufacturing, News, Quote, Products), home, doc (Sustainability, About),
// article, product. Every class is written out in full so Tailwind can find it.
const link = '[transition:color_.2s] hover:text-white';

const base = {
  footer: 'bg-green-900 pt-20 pb-8 text-[15px] text-[rgba(255,255,255,.7)] phone:pt-20',
  grid: 'grid grid-cols-[1.3fr_.8fr_1.2fr_1.5fr] gap-10 pb-12 lt-960:grid-cols-2 phone:grid-cols-1',
  logoImg: 'block h-[64px] w-auto',
  about: 'mt-5 mb-6 max-w-[320px]',
  heading: 'mb-[18px] text-[15px] font-semibold text-white',
  list: 'grid list-none gap-[11px]',
  link,
  social: 'flex gap-[10px]',
  socialLink:
    'grid size-10 place-items-center rounded-full bg-[rgba(255,255,255,.08)] [transition:background_.2s,color_.2s] hover:bg-white hover:text-green-900 [&_svg]:size-4',
  contactItem: 'flex items-start gap-3',
  contactIcon: 'mt-[3px] size-[18px] shrink-0 text-leaf',
  locations: 'grid content-start gap-[18px]',
  locationsHeading: 'mb-0 text-[15px] font-semibold text-white',
  address: 'pl-0 text-[14px] leading-[1.6] not-italic',
  addressName: 'block font-semibold text-white',
  bottom: 'flex flex-wrap items-center justify-center gap-5 pt-7 text-center text-[14px]',
  icons: true,
  addressComma: false,
};

export const footerClasses = {
  base,
  // Home adds letter-spacing to the tagline and the office addresses.
  home: {
    ...base,
    addressComma: true,
    about: `${base.about} tracking-[.04em]`,
    address: `${base.address} tracking-[.04em]`,
  },
  // Products, Sustainability and About: lighter headings (weight 500).
  doc: {
    ...base,
    heading: 'mb-[18px] text-[15px] font-medium text-white',
    locationsHeading: 'mb-0 text-[15px] font-medium text-white',
  },
  // Denim and woven product pages: tighter on phones.
  product: {
    ...base,
    footer: 'bg-green-900 pt-20 pb-8 text-[15px] text-[rgba(255,255,255,.7)] lt-760:pt-14 lt-760:pb-7',
    grid: 'grid grid-cols-[1.3fr_.8fr_1.2fr_1.5fr] gap-10 pb-12 lt-1100:grid-cols-2 lt-760:grid-cols-1 lt-760:gap-9',
  },
  // Article pages: a smaller footer with its own markup (no icons) and a ruled bottom line.
  article: {
    footer: 'bg-green-900 pt-[72px] pb-7 text-[rgba(255,255,255,.7)] phone:pt-14',
    grid: 'grid grid-cols-[1.2fr_.8fr_1fr_1.2fr] gap-10 lt-1100:grid-cols-2 phone:grid-cols-1',
    logoImg: 'block h-[64px] w-auto phone:h-[52px]',
    about: 'mt-[18px] max-w-[300px] text-[14px] leading-[1.7]',
    heading: 'mb-[18px] font-body text-[15px] font-semibold text-white',
    list: 'list-none',
    item: 'mb-[10px] text-[13px] leading-[1.7]',
    link: 'hover:text-white',
    social: 'mt-5 flex gap-[10px]',
    socialLink:
      'grid size-[34px] place-items-center rounded-full border border-[rgba(255,255,255,.18)] text-white [&_svg]:size-4',
    locations: '',
    locationsHeading: 'mb-[18px] font-body text-[15px] font-semibold text-white',
    address: 'mb-[10px] text-[13px] leading-[1.7] not-italic',
    addressName: 'block font-semibold text-white',
    bottom: 'mt-8 border-t border-[rgba(255,255,255,.14)] pt-6 text-center text-[13px]',
    icons: false,
    addressComma: false,
  },
};
