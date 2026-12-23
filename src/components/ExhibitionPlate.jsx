import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '../lib/utils';

/**
 * Architectural exhibition plate with a GPU-composited radial cursor spotlight
 * (via Framer Motion useMotionTemplate — never stuck at 0,0 and zero re-renders)
 * and crisp cobalt corner-bracket lock-on on hover/focus.
 */
export default function ExhibitionPlate({
  children,
  className = '',
  as = 'div',
  spotlight = true,
  brackets = true,
  ...props
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const background = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, var(--spotlight-color), transparent 72%)`;

  const handleMouseMove = (event) => {
    if (!spotlight) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
    props.onMouseMove?.(event);
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={cn(
        'group/plate relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] transition-colors duration-300 hover:border-[var(--border-strong)]',
        brackets && 'bracket-frame',
        className
      )}
      {...props}
    >
      {spotlight && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/plate:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
