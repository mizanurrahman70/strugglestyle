import { LocationSwitcher } from './LocationSwitcher';
import { locClasses as c } from './classes';

// "Find our offices": heading and the office switcher (a client leaf).
export function Locations({ locations }) {
  return (
    <section className={c.section} aria-labelledby="loc-title">
      <div className="wrap">
        <div className={c.head}>
          <div>
            <h2 id="loc-title" className={c.title}>
              {locations.title}
            </h2>
          </div>
          <p className={c.lead}>{locations.lead}</p>
        </div>
        <LocationSwitcher offices={locations.offices} mapTitle={locations.mapTitle} openLabel={locations.openLabel} />
      </div>
    </section>
  );
}
