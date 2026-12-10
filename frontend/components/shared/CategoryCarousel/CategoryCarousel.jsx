'use client';

import { useRef } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { CategoryCard } from './CategoryCard';
import { useCarousel } from './useCarousel';

// The endless carousel: the category set three times over, so a wide screen always has cards on both
// sides of the centre, plus the two arrows. All motion is driven by useCarousel.
// Category carousel classes (legacy .cats / .cat on Home and Products). The controller toggles the
// state classes `active`, `playing`, `far` and `jump` on each .cat; they are read here with arbitrary variants.
// The section itself fills the first screen and differs per page (legacy #products rules).
export function CategoryCarousel({ categories, variant = 'home' }) {
  const track = useRef(null);
  const prev = useRef(null);
  const next = useRef(null);
  useCarousel({ trackRef: track, prevRef: prev, nextRef: next, ids: categories.map((c) => c.id).join('|') });
  return (
    <>
      <div
        className={`${'cats relative h-[calc(var(--cw)*1.66+130px)] touch-pan-y overflow-hidden select-none [--cw:220px] [--gap:16px]'}${variant === 'products' ? ` ${'phone:[--gap:12px]'}` : ''}`}
        ref={track}
      >
        {[0, 1, 2].flatMap((copy) =>
          categories.map((category) => (
            <CategoryCard key={`${copy}-${category.id}`} category={category} hidden={copy > 0} variant={variant} />
          )),
        )}
      </div>
      <div className="cats-nav mt-[clamp(12px,2.5vh,28px)] flex justify-center gap-[10px]">
        <button
          type="button"
          className="grid size-[50px] place-items-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white tablet-short:size-[42px] [&_svg]:size-[18px]"
          data-editor-live=""
          id="catPrev"
          aria-label="Previous category"
          ref={prev}
        >
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          className="grid size-[50px] place-items-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white tablet-short:size-[42px] [&_svg]:size-[18px]"
          data-editor-live=""
          id="catNext"
          aria-label="Next category"
          ref={next}
        >
          <ArrowRightIcon strokeWidth="2.4" />
        </button>
      </div>
    </>
  );
}
