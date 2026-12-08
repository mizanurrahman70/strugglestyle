import { FactorySlider } from './FactorySlider';
import { glanceClasses as c } from './classes';

// "Our factories at a glance": heading and the factory slider (a client leaf).
export function FactoryGlance({ intro, factories }) {
  return (
    <section className={c.section} id="factory">
      <div className="wrap">
        <div className={c.head}>
          <div>
            <h2 className={c.title}>{intro.title}</h2>
            <p className={c.lead}>{intro.lead}</p>
          </div>
        </div>
        <FactorySlider factories={factories} label={intro.ariaLabel} />
      </div>
    </section>
  );
}
