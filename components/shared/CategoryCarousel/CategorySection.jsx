import { CategoryCarousel } from './CategoryCarousel';
import { carouselClasses as c, sectionClasses } from './classes';

// "Offering a diverse range of products": heading, the carousel and its arrows. Used on Home and Products
// (same markup in both; `variant` picks the page's own spacing around the section).
export function CategorySection({ intro, categories, variant = 'home' }) {
  return (
    <section id="products" className={sectionClasses[variant]}>
      <div className="w-full">
        <div className={`rv ${c.head}`}>
          <h2 className={c.title}>{intro.title}</h2>
          <p className={c.lead}>{intro.lead}</p>
        </div>
        <CategoryCarousel categories={categories} variant={variant} />
      </div>
    </section>
  );
}
