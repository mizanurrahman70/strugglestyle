'use client';

import { useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import { Dock } from './Dock';
import { InfoChips } from './InfoChips';
import { LookStage } from './LookStage';
import { Rail } from './Rail';
import { RailFlyout } from './RailFlyout';
import { SwatchCard } from './SwatchCard';
import { ZoomControls } from './ZoomControls';
import { showClasses as c } from './classes';
import { useTilt } from '../useTilt';
import { useWarmCache } from './useWarmCache';
import { useZoomPan } from './useZoomPan';
import {
  colourOf,
  colourSummary,
  currentLookUrl,
  fabricOf,
  lookCode,
  lookMoq,
  lookName,
  swatchSmallUrl,
  swatchUrl,
  warmUrls,
  worn,
} from '../utils';

// The 3D showcase: the avatar on its pedestal, floating info chips, the option rail with its flyout, the colour dock
// and the zoom controls. It tilts toward the pointer, zooms by wheel, double-click and buttons, and pans by drag.
export function Showcase({ cat, state, actions, hasStyleBar }) {
  const { sel, view, flyOpen, mode } = state;
  const showRef = useRef(null);
  const sceneRef = useRef(null);
  const figRef = useRef(null);
  const zoom = useZoomPan({ showRef, figRef, view });
  useTilt({ elRef: showRef, targetRef: sceneRef, degrees: 10, paused: zoom.zoom > 1 });
  useWarmCache(warmUrls(cat, sel));

  const fabric = fabricOf(cat, sel);
  const name = lookName(cat, sel);
  const summary = colourSummary(cat, sel);
  const firstColour = colourOf(cat, sel, worn(cat, sel)[0].id);
  const url = currentLookUrl(cat, sel);
  const alt = `${name} in ${summary.toLowerCase()} on the 3D avatar`;
  const [initial] = useState(() => ({ url, alt }));
  const info = {
    name,
    code: lookCode(cat, sel),
    moq: `${lookMoq(cat, sel)} pcs`,
    fabric: `${fabric.label} · ${summary}`,
    gsm: `${fabric.gsm} · ${fabric.comp}`,
  };
  const tint = fabric.colours.find(([id]) => id === firstColour)[2];

  return (
    <section
      ref={showRef}
      className={cn(c.root, hasStyleBar && c.rootBar)}
      id="show"
      aria-label="Look showcase"
      data-view={view}
      data-zoomed={zoom.zoom > 1}
      data-dragging={zoom.dragging}
      style={{ '--tint': tint }}
      {...zoom.showProps}
    >
      <div className={c.halo} aria-hidden="true" />
      <div className={c.floor} aria-hidden="true" />
      <div className={c.scene} ref={sceneRef}>
        <div className={c.pedestal} aria-hidden="true" />
        <div className={c.shadow} aria-hidden="true" />
        <LookStage
          figRef={figRef}
          url={url}
          alt={alt}
          mode={mode}
          caption={`${name} · ${summary}`}
          initial={initial}
          pose={zoom}
          anim={zoom.anim}
        />
        <SwatchCard swatch={swatchUrl(cat, fabric.id, firstColour)} />
        <InfoChips info={info} animate={mode !== undefined} swatchSmall={swatchSmallUrl(cat, fabric.id, firstColour)} />
      </div>
      <Rail
        cat={cat}
        sel={sel}
        flyOpen={flyOpen}
        onToggle={(key) => (flyOpen === key ? actions.closeFly() : actions.openFly(key))}
        views={cat.views}
        view={view}
        onView={actions.setView}
      />
      <RailFlyout open={flyOpen} cat={cat} sel={sel} actions={actions} showRef={showRef} />
      <ZoomControls zoom={zoom.zoom} onIn={zoom.zoomIn} onOut={zoom.zoomOut} onReset={zoom.reset} />
      <Dock cat={cat} sel={sel} onPickColour={actions.pickColour} />
    </section>
  );
}
