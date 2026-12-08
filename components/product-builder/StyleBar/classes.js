// Style bar classes (legacy denim.html: .stylebar, .styles, .sty, .sb-nav). The bar carries data-overflow when the
// tabs don't fit; the tabs read their own aria-checked state through the named group `sty`.
export const barClasses = {
  bar: 'group/bar sticky top-[var(--hdr)] z-40 mt-[var(--hdr)] border-b border-line bg-[rgba(255,255,255,.96)] backdrop-blur-[14px] [transition:top_.38s_var(--ease),transform_.38s_var(--ease)]',
  inner: 'flex h-[60px] items-stretch px-8 lt-760:h-[52px] lt-760:px-1',
  strip:
    'flex min-w-0 flex-1 overflow-x-auto [scroll-behavior:smooth] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ' +
    'lt-760:group-data-[overflow=true]/bar:[mask-image:linear-gradient(90deg,#000_85%,transparent)]',
  tab:
    'group/sty relative flex flex-none items-center gap-[10px] px-5 text-[13px] font-medium whitespace-nowrap text-[#8A8A85] [transition:color_.2s] hover:text-text aria-checked:text-text ' +
    "focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:-outline-offset-4 after:absolute after:right-5 after:bottom-[-1px] after:left-5 after:h-[2px] after:bg-text after:content-[''] " +
    'after:[transform:scaleX(0)] after:[transition:transform_.35s_var(--ease)] aria-checked:after:[transform:scaleX(1)] lt-760:px-3 lt-760:after:right-3 lt-760:after:left-3',
  photo:
    'size-10 flex-none overflow-hidden rounded-full bg-studio [transition:width_.3s_var(--ease),height_.3s_var(--ease)] group-aria-checked/sty:size-12',
  image: 'size-full object-cover [object-position:50%_15%]',
  nav: 'hidden flex-none items-center gap-1 pl-3 group-data-[overflow=true]/bar:flex lt-760:group-data-[overflow=true]/bar:hidden',
  navButton:
    'grid size-[30px] place-items-center rounded-full border border-line text-text [transition:border-color_.2s] hover:border-text [&_svg]:size-[14px]',
};
