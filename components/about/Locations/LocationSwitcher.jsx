'use client';

import { useState } from 'react';
import { MapFrame } from './MapFrame';
import { OfficeButton } from './OfficeButton';
import { locClasses as c } from './classes';

// The office list beside the map. The first office is shown; choosing another switches the map.
export function LocationSwitcher({ offices, mapTitle, openLabel }) {
  const [active, setActive] = useState(0);
  return (
    <div className={c.grid}>
      <ul className={c.list}>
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
