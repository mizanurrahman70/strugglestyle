'use client';

import { useState } from 'react';
import { MapFrame } from './MapFrame';
import { OfficeButton } from './OfficeButton';

// The office list beside the map. The first office is shown; choosing another switches the map.
export function LocationSwitcher({ offices, mapTitle, openLabel }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1.6fr)] items-stretch gap-8 lt-960:grid-cols-[1fr]">
      <ul className="grid rv list-none content-start gap-[14px]">
        {offices.map((office, i) => (
          <li key={office.id}>
            <OfficeButton office={office} pressed={i === active} onSelect={() => setActive(i)} />
          </li>
        ))}
      </ul>
      <MapFrame query={offices[active].query} title={mapTitle} openLabel={openLabel} />
    </div>
  );
}
