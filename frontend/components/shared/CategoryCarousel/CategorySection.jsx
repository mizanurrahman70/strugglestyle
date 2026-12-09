import { CategoryCarousel } from './CategoryCarousel';

// "Offering a diverse range of products": heading, the carousel and its arrows. Used on Home and Products
// (same markup in both; `variant` picks the page's own spacing around the section).
export function CategorySection({ intro, categories, variant = 'home' }) {
  return (
    <section
      id="products"
      className={
        variant === 'products'
          ? 'flex min-h-[calc(100svh-84px)] flex-col justify-start pt-4 pb-8 phone:min-h-[calc(100svh-72px)] gt-1180:snap-start tablet-short:pb-4'
          : 'flex min-h-[calc(100svh-84px)] flex-col justify-center pt-9 pb-8 tablet-short:pt-5 tablet-short:pb-4'
      }
    >
      <div className="w-full">
        <div className={`rv ${'cats-head mx-auto mb-[clamp(16px,3.5vh,48px)] max-w-none px-8 text-center phone:px-5'}`}>
          <h2 className="mb-[14px] text-[clamp(20px,3.6vw,48px)] text-balance whitespace-nowrap phone:text-[clamp(26px,7.4vw,32px)] phone:whitespace-normal tablet-short:mb-2 tablet-short:text-[clamp(20px,min(3.6vw,6vh),40px)]">
            {intro.title}
          </h2>
          <p className="lead mx-auto max-w-[720px] tablet-short:text-[15px] tablet-short:leading-[1.45]">
            {intro.lead}
          </p>
        </div>
        <CategoryCarousel categories={categories} variant={variant} />
      </div>
    </section>
  );
}
