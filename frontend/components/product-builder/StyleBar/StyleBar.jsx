'use client';

import { Img } from '@/components/ui/Img';
import { useStyleBar } from './useStyleBar';

// The denim style bar under the header: a radio group of styles (a small portrait and a name). Arrow keys move
// between styles, and side arrows scroll the strip when the styles don't fit.
// Style bar classes (legacy denim.html: .stylebar, .styles, .sty, .sb-nav). The bar carries data-overflow when the
// tabs don't fit; the tabs read their own aria-checked state through the named group `sty`.
// `linked` (CMS page): each tab names its collection in the editor (data-field), so a click opens it in the panel.
export function StyleBar({ styles, repeat, linked = false, onPick }) {
  const { tabs, active, overflow, strip, select, onKeyDown, scrollBy } = useStyleBar({ styles, repeat, onPick });
  return (
    <nav
      className="group/bar sticky top-[var(--hdr)] z-40 mt-[var(--hdr)] border-b border-line bg-[rgba(255,255,255,.96)] backdrop-blur-[14px] [transition:top_.38s_var(--ease),transform_.38s_var(--ease)]"
      aria-label="Styles"
      data-overflow={overflow}
      data-editor-live
      data-pdp-top=""
    >
      <div className="flex h-[60px] items-stretch px-8 lt-760:h-[52px] lt-760:px-1">
        <div
          className="flex min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto [scroll-behavior:smooth] lt-760:group-data-[overflow=true]/bar:[mask-image:linear-gradient(90deg,#000_85%,transparent)] [&::-webkit-scrollbar]:hidden"
          ref={strip}
          role="radiogroup"
          aria-label="Style"
          onKeyDown={onKeyDown}
        >
          {tabs.map((style, i) => (
            <button
              key={i}
              type="button"
              className={
                "group/sty relative flex flex-none items-center gap-[10px] px-5 text-[13px] font-medium whitespace-nowrap text-[#8A8A85] [transition:color_.2s] after:absolute after:right-5 after:bottom-[-1px] after:left-5 after:h-[2px] after:[transform:scaleX(0)] after:bg-text after:content-[''] after:[transition:transform_.35s_var(--ease)] hover:text-text focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:-outline-offset-4 aria-checked:text-text aria-checked:after:[transform:scaleX(1)] lt-760:px-3 lt-760:after:right-3 lt-760:after:left-3"
              }
              role="radio"
              data-variant={style.id}
              data-tab={i}
              data-field={linked ? `collections[${i % styles.length}].label` : undefined}
              aria-checked={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={(e) => select(i, e.currentTarget)}
            >
              <span className="size-10 flex-none overflow-hidden rounded-full bg-studio [transition:width_.3s_var(--ease),height_.3s_var(--ease)] group-aria-checked/sty:size-12">
                <Img src={style.thumb} alt="" className="size-full object-cover [object-position:50%_15%]" />
              </span>
              {style.label}
            </button>
          ))}
        </div>
        <div className="hidden flex-none items-center gap-1 pl-3 group-data-[overflow=true]/bar:flex lt-760:group-data-[overflow=true]/bar:hidden">
          <button
            type="button"
            className="grid size-[30px] place-items-center rounded-full border border-line text-text [transition:border-color_.2s] hover:border-text [&_svg]:size-[14px]"
            aria-label="Scroll styles left"
            onClick={() => scrollBy(-1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="grid size-[30px] place-items-center rounded-full border border-line text-text [transition:border-color_.2s] hover:border-text [&_svg]:size-[14px]"
            aria-label="Scroll styles right"
            onClick={() => scrollBy(1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
