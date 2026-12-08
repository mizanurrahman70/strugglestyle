'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ZOOM_STEP, clampPan, clampZoom, wheelFactor } from './zoom';

const CENTRED = { zoom: 1, panX: 0, panY: 0 };

// Zoom and pan for the look: buttons, mouse wheel, double-click and drag-to-pan (legacy showcase script).
// Scrolling down at 100% is left alone so the page still scrolls. A change of view resets the zoom.
export function useZoomPan({ showRef, figRef, view }) {
  const [pose, setPose] = useState(CENTRED);
  const [seenView, setSeenView] = useState(view);
  const [smooth, setSmooth] = useState(false); // buttons and double-click glide
  const [wheeling, setWheeling] = useState(false); // the wheel and dragging follow the pointer directly
  const [dragging, setDragging] = useState(false);
  const live = useRef({ pose, view, drag: null, smoothTimer: 0, wheelTimer: 0 });

  if (seenView !== view) {
    setSeenView(view);
    setPose(CENTRED);
  }
  useEffect(() => {
    live.current.view = view;
    live.current.pose = seenView === view ? pose : CENTRED;
  });

  const commit = useCallback(
    (raw) => {
      const fig = figRef.current;
      const next = clampPan({
        ...raw,
        figWidth: fig?.offsetWidth ?? 0,
        figHeight: fig?.offsetHeight ?? 0,
        view: live.current.view,
      });
      live.current.pose = next;
      setPose(next);
    },
    [figRef],
  );
  const setZoomTo = useCallback((z) => commit({ ...live.current.pose, zoom: clampZoom(z) }), [commit]);
  const reset = useCallback(() => commit(CENTRED), [commit]);
  const glide = useCallback(() => {
    setSmooth(true);
    clearTimeout(live.current.smoothTimer);
    live.current.smoothTimer = setTimeout(() => setSmooth(false), 400);
  }, []);

  // The wheel listener must be non-passive to be able to stop the page from scrolling.
  useEffect(() => {
    const show = showRef.current;
    const state = live.current;
    const onWheel = (e) => {
      if (e.target.closest('[data-zoom-controls]')) return;
      if (state.pose.zoom <= 1 && e.deltaY > 0) return;
      e.preventDefault();
      setWheeling(true);
      setZoomTo(state.pose.zoom * wheelFactor(e.deltaY));
      clearTimeout(state.wheelTimer);
      state.wheelTimer = setTimeout(() => setWheeling(false), 160);
    };
    show.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      show.removeEventListener('wheel', onWheel);
      clearTimeout(state.wheelTimer);
      clearTimeout(state.smoothTimer);
    };
  }, [showRef, setZoomTo]);

  const endDrag = (e) => {
    const { drag } = live.current;
    if (!drag || e.pointerId !== drag.id) return;
    live.current.drag = null;
    setDragging(false);
  };

  const showProps = {
    onDoubleClick(e) {
      if (e.target.closest('button,a')) return;
      glide();
      if (live.current.pose.zoom > 1) reset();
      else setZoomTo(2);
    },
    onPointerDown(e) {
      const { pose: p } = live.current;
      if (p.zoom <= 1 || e.button !== 0 || e.target.closest('button,a')) return;
      live.current.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, panX: p.panX, panY: p.panY };
      setDragging(true);
      try {
        showRef.current.setPointerCapture(e.pointerId);
      } catch {
        // pointer capture is optional
      }
    },
    onPointerMove(e) {
      const { drag } = live.current;
      if (!drag || e.pointerId !== drag.id) return;
      commit({
        zoom: live.current.pose.zoom,
        panX: drag.panX + e.clientX - drag.x,
        panY: drag.panY + e.clientY - drag.y,
      });
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };

  const current = seenView === view ? pose : CENTRED;
  return {
    ...current,
    dragging,
    anim: wheeling || dragging ? 'none' : smooth ? 'smooth' : '',
    zoomIn: () => (glide(), setZoomTo(live.current.pose.zoom * ZOOM_STEP)),
    zoomOut: () => (glide(), setZoomTo(live.current.pose.zoom / ZOOM_STEP)),
    reset: () => (glide(), reset()),
    showProps,
  };
}
