import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const GRID_STEP = 56;
const INFLUENCE_RADIUS = 190;

/**
 * Interactive architectural coordinate grid rendered on a single 2D canvas.
 * Draws hairline intersections that gently illuminate in signal cobalt near the pointer.
 * Respects prefers-reduced-motion and pauses when tab is hidden.
 */
export default function SignalGrid({ className = '' }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    const getColors = () => {
      const dark = theme === 'dark';
      return {
        line: dark ? 'rgba(226, 232, 240, 0.045)' : 'rgba(17, 19, 24, 0.05)',
        tick: dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(17, 19, 24, 0.16)',
        accent: dark ? '91, 142, 255' : '29, 78, 216',
      };
    };

    const draw = () => {
      const { line, tick, accent } = getColors();
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer lerp
      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;

      // Vertical & horizontal hairline grid
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += GRID_STEP) {
        const px = Math.floor(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= height; y += GRID_STEP) {
        const py = Math.floor(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // Subtle crosshair ticks at intersections; cobalt near pointer
      for (let x = 0; x <= width; x += GRID_STEP) {
        for (let y = 0; y <= height; y += GRID_STEP) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (!reducedMotion && pointer.active && dist < INFLUENCE_RADIUS) {
            const strength = 1 - dist / INFLUENCE_RADIUS;
            const eased = strength * strength;
            const arm = 3 + eased * 4.5;
            ctx.strokeStyle = `rgba(${accent}, ${0.22 + eased * 0.65})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(x - arm, y);
            ctx.lineTo(x + arm, y);
            ctx.moveTo(x, y - arm);
            ctx.lineTo(x, y + arm);
            ctx.stroke();
          } else {
            ctx.strokeStyle = tick;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - 2.5, y);
            ctx.lineTo(x + 2.5, y);
            ctx.moveTo(x, y - 2.5);
            ctx.lineTo(x, y + 2.5);
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion && !isCoarse && pointer.active) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.active = true;
      if (!rafId && !reducedMotion && !isCoarse) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = -9999;
      pointer.targetY = -9999;
      draw();
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const parent = canvas.parentElement;
    if (!reducedMotion && !isCoarse && parent) {
      parent.addEventListener('pointermove', onPointerMove, { passive: true });
      parent.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      if (parent) {
        parent.removeEventListener('pointermove', onPointerMove);
        parent.removeEventListener('pointerleave', onPointerLeave);
      }
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none w-full h-full [mask-image:radial-gradient(ellipse_85%_80%_at_55%_45%,black_30%,transparent_100%)] ${className}`}
    />
  );
}
