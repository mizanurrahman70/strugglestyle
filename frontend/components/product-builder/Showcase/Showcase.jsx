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
import { useFieldPaths } from '../BuilderText';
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
// Showcase classes (legacy woven.html: .show, .scene, .fig, .chip, .rail, .fly, .dock, .zoom). The showcase root carries
// data-view (look | detail | fabric), data-zoomed, data-dragging and data-tilting; children read them through the
// named group `show`. Every class is written out in full so Tailwind can find it.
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
  // Editor: the avatar opens its uploaded picture, or the tab's "Avatar pictures" list when it has none.
  const { field } = useFieldPaths();
  const picture = cat.pictureAt?.[url];
  const pictureAttr = field(picture === undefined ? 'pictures' : `pictures[${picture}].image`);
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
      className={cn(
        'show group/show sticky top-[var(--hdr)] isolate h-[calc(100vh-var(--hdr))] min-h-[640px] overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#FFFFFF_0%,#F3F2EE_55%,#E8E6DF_100%)] [--feet:16%] [perspective:1600px] data-[zoomed=true]:cursor-grab data-[zoomed=true]:data-[dragging=true]:cursor-grabbing lt-760:relative lt-760:top-0 lt-760:aspect-[4/5.4] lt-760:h-auto lt-760:min-h-0 lt-760:[--feet:24%]',
        hasStyleBar &&
          'top-[calc(var(--hdr)+60px)] h-[calc(100vh-var(--hdr)-60px)] lt-760:top-0 lt-760:h-auto lt-760:min-h-0 gt-760:h-[calc(100svh-var(--hdr)-60px)] gt-760:min-h-[460px]',
      )}
      id="show"
      data-bar={hasStyleBar ? '' : undefined}
      aria-label="Look showcase"
      data-view={view}
      data-zoomed={zoom.zoom > 1}
      data-dragging={zoom.dragging}
      style={{ '--tint': tint }}
      {...zoom.showProps}
    >
      <div
        className="absolute top-[42%] left-1/2 -z-[1] aspect-square w-[58%] [transform:translate(-50%,-50%)] rounded-full opacity-70 blur-[90px] [background:var(--tint,#E9E4DA)] [transition:background-color_1s_var(--ease)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-1/2 -bottom-[8%] -left-1/2 -z-[1] h-[48%] origin-[50%_100%] [transform:rotateX(78deg)] [background-image:linear-gradient(rgba(17,64,42,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(17,64,42,.08)_1px,transparent_1px)] [mask-image:linear-gradient(to_top,#000_5%,transparent_80%)] [background-size:60px_60px]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] [transition:transform_.9s_var(--ease)] group-data-[tilting=true]/show:[transition:transform_.15s_linear] motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]!"
        ref={sceneRef}
      >
        <div
          className={
            "absolute bottom-[var(--feet)] left-1/2 aspect-[4.2] w-[min(52%,440px)] [transform:translate(-50%,50%)] rounded-[50%] bg-[radial-gradient(closest-side,#fff,rgba(255,255,255,.7)_55%,rgba(255,255,255,0))] shadow-[0_0_0_1px_rgba(43,36,28,.07),0_18px_30px_-18px_rgba(33,28,22,.25)] [transition:opacity_.5s] group-data-[view=detail]/show:opacity-0 group-data-[view=fabric]/show:opacity-0 after:absolute after:[inset:12%_7%] after:[animation:spin_40s_linear_infinite] after:rounded-[50%] after:border-[1.5px] after:border-dashed after:border-[rgba(154,117,48,.45)] after:content-[''] motion-reduce:after:[animation:none] lt-760:w-[70%]"
          }
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[var(--feet)] left-1/2 h-[30px] w-[min(22%,180px)] [transform:translate(-50%,40%)] rounded-[50%] bg-[radial-gradient(closest-side,rgba(15,31,23,.35),transparent)] blur-[3px] [transition:opacity_.5s] group-data-[view=detail]/show:opacity-0 group-data-[view=fabric]/show:opacity-0 lt-760:w-[30%]"
          aria-hidden="true"
        />
        <LookStage
          figRef={figRef}
          url={url}
          alt={alt}
          mode={mode}
          caption={`${name} · ${summary}`}
          initial={initial}
          pose={zoom}
          anim={zoom.anim}
          fieldAttr={pictureAttr}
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
