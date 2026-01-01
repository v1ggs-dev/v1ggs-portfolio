import React, { useRef } from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function BentoGrid({ className, children }) {
    return (
        <div
            className={cn(
                "grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto auto-rows-auto",
                className
            )}
        >
            {children}
        </div>
    );
}

export function BentoCard({
    className,
    children,
    colSpan = 1,
    rowSpan = 1,
}) {
    const ref = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // 3D Tilt effect values
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);

    // Optimized spring config - faster response, less CPU usage
    const springConfig = { damping: 30, stiffness: 400, mass: 0.5 };
    const springRotateX = useSpring(rotateX, springConfig);
    const springRotateY = useSpring(rotateY, springConfig);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();

        mouseX.set(clientX - left);
        mouseY.set(clientY - top);

        // Reduced tilt intensity for smoother feel (8° → 5°)
        const xPct = (clientX - left) / width - 0.5;
        const yPct = (clientY - top) / height - 0.5;
        rotateX.set(yPct * -5);
        rotateY.set(xPct * 5);
    }

    function handleMouseLeave() {
        rotateX.set(0);
        rotateY.set(0);
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d",
            }}
            className={cn(
                "group/card relative rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-panel)] overflow-hidden will-change-transform",
                colSpan === 1 ? "md:col-span-1" :
                    colSpan === 2 ? "md:col-span-2" : "md:col-span-3",
                rowSpan === 1 ? "md:row-start-auto" : "md:row-span-2",
                className
            )}
        >
            {/* Spotlight Effect - CSS transition instead of motion */}
            <div
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-200 group-hover/card:opacity-100"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--accent-glow), transparent 70%)`,
                    opacity: 0.12,
                    '--mouse-x': `${mouseX.get()}px`,
                    '--mouse-y': `${mouseY.get()}px`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 h-full w-full">
                {children}
            </div>
        </motion.div>
    );
}
