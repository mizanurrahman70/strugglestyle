'use client';

import { useRef } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { CategoryCard } from './CategoryCard';
import { carouselClasses as c } from './classes';
import { useCarousel } from './useCarousel';

// The endless carousel: the category set three times over, so a wide screen always has cards on both
// sides of the centre, plus the two arrows. All motion is driven by useCarousel.
export function CategoryCarousel({ categories, variant = 'home' }) {
  const track = useRef(null);
  const prev = useRef(null);
  const next = useRef(null);
  useCarousel({ trackRef: track, prevRef: prev, nextRef: next });
  return (
    <>
      <div className={`${c.track}${variant === 'products' ? ` ${c.trackPhoneGap}` : ''}`} ref={track}>
        {[0, 1, 2].flatMap((copy) =>
          categories.map((category) => (
            <CategoryCard key={`${copy}-${category.id}`} category={category} hidden={copy > 0} />
          )),
        )}
      </div>
      <div className={c.nav}>
        <button type="button" className={c.navButton} id="catPrev" aria-label="Previous category" ref={prev}>
          <ArrowLeftIcon />
        </button>
        <button type="button" className={c.navButton} id="catNext" aria-label="Next category" ref={next}>
          <ArrowRightIcon strokeWidth="2.4" />
        </button>
      </div>
    </>
  );
}
