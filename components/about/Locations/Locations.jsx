import { LocationSwitcher } from './LocationSwitcher';

// "Find our offices": heading and the office switcher (a client leaf).
// "Find our offices": office list and live map (legacy .loc-*).
export function Locations({ locations }) {
  return (
    <section className="loc-sec border-t border-border bg-soft" aria-labelledby="loc-title">
      <div className="wrap">
        <div className="mb-12 flex rv flex-col items-center justify-center gap-4 text-center">
          <div>
            <h2 id="loc-title" className="mt-4 text-text">
              {locations.title}
            </h2>
          </div>
          <p className="lead mx-auto max-w-[520px] text-[#4A4237]">{locations.lead}</p>
        </div>
        <LocationSwitcher offices={locations.offices} mapTitle={locations.mapTitle} openLabel={locations.openLabel} />
      </div>
    </section>
  );
}
