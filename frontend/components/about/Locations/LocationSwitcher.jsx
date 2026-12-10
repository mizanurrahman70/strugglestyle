'use client';

import { useRef, useState } from 'react';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { MapFrame } from './MapFrame';
import { OfficeButton } from './OfficeButton';

// The office list beside the map. The first office is shown; choosing another switches the map.
export function LocationSwitcher({ offices, mapTitle, openLabel }) {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  // In the page editor, opening an office in the side panel shows it on the map, and choosing one tells the panel.
  useEditorOpen(root, 'offices', ({ index }) => index < offices.length && setActive(index));
  const choose = (i) => {
    setActive(i);
    announceSelect(root, 'offices', { index: i });
  };
  return (
    <div ref={root} className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1.6fr)] items-stretch gap-8 lt-960:grid-cols-[1fr]">
      <ul data-editor-live className="grid rv list-none content-start gap-[14px]">
        {offices.map((office, i) => (
          <li key={office.id}>
            <OfficeButton office={office} pressed={i === active} onSelect={() => choose(i)} />
          </li>
        ))}
      </ul>
      <MapFrame query={offices[active].query} title={mapTitle} openLabel={openLabel} />
    </div>
  );
}
