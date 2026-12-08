// Legacy .btn rules (index/manufacturing/news/quote/products: lines ~62–75), translated one-for-one.
// The icon shift uses `transform`, not Tailwind's translate-x, because the transition animates
// `transform` (styles/TAILWIND.md).
export const base =
  'inline-flex items-center justify-center gap-[10px] h-[52px] px-[26px] rounded-[999px] text-[15px] font-semibold whitespace-nowrap ' +
  '[&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]';

// `.btn` transition: most pages include transform; About, Article and the product pages don't.
export const transition = {
  full: '[transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s]',
  basic: '[transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s]',
};

// Article: icons don't slide on hover and never shrink (`.btn svg{flex:none}` there).
export const staticIcon = 'hover:[&_svg]:[transform:none] [&_svg]:flex-none [&_svg]:[transition:none]';

export const variants = {
  primary:
    'bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-900 ' +
    'hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
  white: 'bg-white text-green-700 hover:bg-green-100',
  outline: 'border-0 bg-green-100 text-text hover:bg-[#EBDDBB]',
  'outline-fill':
    'border-0 bg-green-100 text-text hover:bg-green-800 hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
  glass: 'border-0 text-white bg-[rgba(255,255,255,.18)] backdrop-blur-[8px] hover:bg-[rgba(255,255,255,.28)]',
  // Product pages (green palette): solid primary and ghost.
  solid: 'bg-green-700 text-white hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)]',
  ghost: 'border border-solid border-text hover:bg-text hover:text-white',
};

export const sizes = {
  md: '',
  sm: 'h-[44px] px-5 text-[14px]',
};
