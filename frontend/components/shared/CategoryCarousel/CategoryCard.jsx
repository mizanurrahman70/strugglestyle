'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { productPageKey } from '@strugglestyle/sections';
import { announceSelect } from '@/components/editor/sync';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { Photo } from '@/components/ui/Photo';
import { mediaUrl } from '@/utils/media';

// One category card: photo, name, summary and an arrow. Its clip (data-clip) is attached by the
// carousel controller. `hidden` marks the repeated copies that make the loop endless: they are
// hidden from screen readers and skipped by Tab. On the Products page (`variant="products"`) the card shows
// the category's product photo when it has one; Home always shows the category image.
export function CategoryCard({ category, hidden = false, variant = 'home' }) {
  const { name, summary, href, image, productImage, clip, holdIntro } = category;
  // In the editor a click on a side card centres it and opens it in the panel; a click on the centred card opens its product page.
  const editing = usePathname().startsWith('/edit');
  const photo = variant === 'products' ? (productImage ?? image) : image;
  return (
    <Link
      href={href}
      className="cat group/cat absolute top-1/2 left-1/2 w-[var(--cw)] [transform:translate(calc(-50%_+_var(--x)_*_(var(--cw)_+_var(--gap))),-50%)] text-text [transition:transform_.7s_var(--ease),opacity_.4s] [&.far]:pointer-events-none [&.far]:opacity-0 [&.jump]:[transition:none]"
      data-slug={category.slug}
      data-clip={clip ? mediaUrl(clip.url) : ''}
      data-hold={holdIntro ? '' : undefined}
      aria-hidden={hidden ? 'true' : undefined}
      tabIndex={hidden ? -1 : undefined}
      draggable={false}
      // Editor: on the Products page a click anywhere on the card opens its detail page, as it does on the site.
      data-editor-live=""
      onClick={(e) => {
        if (!editing) return;
        e.preventDefault();
        // The centred card leads on to its product page (still in the editor); any other card comes to the centre
        // and opens in the panel.
        if (Number(e.currentTarget.style.getPropertyValue('--x')) === 0) {
          window.dispatchEvent(new CustomEvent('editor:go', { detail: productPageKey(category.slug) }));
        } else announceSelect(e.currentTarget, 'categories', { slug: category.slug });
      }}
    >
      <div
        className={
          "media relative h-[calc(var(--cw)*1.3)] overflow-hidden rounded-std bg-soft [transition:height_.55s_var(--ease)] group-[.active]/cat:h-[calc(var(--cw)*1.66)] after:absolute after:inset-0 after:bg-[rgba(30,25,21,0)] after:content-[''] after:[transition:background_.5s] group-hover/cat:after:bg-[rgba(30,25,21,.12)] group-[.playing]/cat:after:bg-transparent!"
        }
      >
        <Photo
          media={photo}
          sizes="(min-width: 860px) 20vw, (min-width: 520px) 34vw, 100vw"
          className="absolute inset-0 size-full object-cover [object-position:center_top] [-webkit-user-drag:none] [transition:transform_1.2s_var(--ease)] group-[.active]/cat:[transform:scale(1.04)]"
          draggable={false}
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-1 pt-[18px] pb-0 tablet-short:pt-[10px]">
        <div>
          <h3 className="text-[22px] tablet-short:text-[19px]">{name}</h3>
          <p className="mt-1 text-[14px] leading-[1.45] text-muted tablet-short:mt-[2px] tablet-short:text-[13px]">
            {summary}
          </p>
        </div>
        <span className="grid size-10 flex-shrink-0 place-items-center rounded-full border border-border [transition:background_.3s,color_.3s,border-color_.3s,transform_.3s_var(--ease)] group-[.active]/cat:[transform:rotate(-45deg)] group-[.active]/cat:border-green-800 group-[.active]/cat:bg-green-800 group-[.active]/cat:text-white [&_svg]:size-[15px]">
          <ArrowRightIcon />
        </span>
      </div>
    </Link>
  );
}
