'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { arrowTarget, frontIndex, lookPose, ringRadius, snapTarget, stepAngle, targetForLook } from './utils';

// The ring's motion: drag/swipe, arrow keys, the arrow buttons and a click on a side look. The animation loop
// writes transforms straight to the look elements (React never re-renders their style), and reports the
// front look through state so the panel can update. Eased exactly as the legacy loop: rot += (target - rot) * .1.
export function useLookRing(count) {
  const ringRef = useRef(null);
  const spinRef = useRef(null);
  const itemRefs = useRef([]);
  const [front, setFront] = useState(0);
  const motion = useRef({ rot: 0, target: 0, vel: 0, dragging: false, lastX: 0, front: 0 });
  const step = stepAngle(count);

  useEffect(() => {
    const m = motion.current;
    let frame = 0;
    const render = () => {
      const ring = ringRef.current;
      if (!ring) return;
      const radius = ringRadius(ring.clientWidth);
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const pose = lookPose({ index, count, rot: m.rot, radius, height: ring.clientHeight });
        el.style.transform = `translateX(${pose.x}px) translateY(${pose.y}px) scale(${pose.scale})`;
        el.style.zIndex = pose.zIndex;
        el.style.opacity = pose.opacity;
        el.style.filter = pose.filter;
      });
      const best = frontIndex(count, m.rot);
      if (best !== m.front) {
        m.front = best;
        setFront(best);
      }
      spinRef.current?.style.setProperty('--spin', `${-m.rot}deg`);
    };
    const tick = () => {
      if (!m.dragging) {
        if (Math.abs(m.vel) > 0.05) {
          m.target += m.vel;
          m.vel *= 0.92;
          if (Math.abs(m.vel) <= 0.05) m.target = snapTarget(m.rot, step);
        }
        m.rot += (m.target - m.rot) * 0.1;
      }
      render();
      frame = requestAnimationFrame(tick);
    };
    render();
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [count, step]);

  // direction: +1 previous look, -1 next look.
  const go = useCallback(
    (direction) => {
      const m = motion.current;
      m.vel = 0;
      m.target = arrowTarget(m.target, step, direction);
    },
    [step],
  );

  const selectLook = useCallback(
    (index) => {
      const m = motion.current;
      if (index === m.front || m.dragging) return;
      m.vel = 0;
      m.target = targetForLook(m.target, step, count, index);
    },
    [step, count],
  );

  const ringProps = {
    onPointerDown(e) {
      if (e.target.closest('button')) return;
      const m = motion.current;
      m.dragging = true;
      m.lastX = e.clientX;
      m.vel = 0;
      ringRef.current.dataset.dragging = 'true';
      ringRef.current.setPointerCapture(e.pointerId);
    },
    onPointerMove(e) {
      const m = motion.current;
      if (!m.dragging) return;
      const dx = e.clientX - m.lastX;
      m.lastX = e.clientX;
      m.rot += dx * 0.25;
      m.target = m.rot;
      m.vel = dx * 0.25;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onKeyDown(e) {
      if (e.key === 'ArrowLeft') go(1);
      if (e.key === 'ArrowRight') go(-1);
    },
  };

  function endDrag() {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    delete ringRef.current.dataset.dragging;
    if (Math.abs(m.vel) <= 0.05) m.target = snapTarget(m.rot, step);
  }

  return { ringRef, spinRef, itemRefs, front, go, selectLook, ringProps };
}
