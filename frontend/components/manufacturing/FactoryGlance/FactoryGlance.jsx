import { FactorySlider } from './FactorySlider';

// "Our factories at a glance": heading and the factory slider (a client leaf).
// "Our factories at a glance" classes (legacy .glance, .gl-*, .glance-grid, .cert-logos).
// The slider stage is a grid with named areas; on phones the arrows drop beside the dots.
export function FactoryGlance({ intro, factories }) {
  return (
    <section className="glance bg-soft" id="factory">
      <div className="wrap">
        <div className="mb-12 flex rv flex-col flex-wrap items-center justify-between gap-0 text-center">
          <div>
            <h2 className="mb-[14px] max-w-none">{intro.title}</h2>
            <p className="lead mx-auto text-balance">{intro.lead}</p>
          </div>
        </div>
        <FactorySlider factories={factories} label={intro.ariaLabel} />
      </div>
    </section>
  );
}
