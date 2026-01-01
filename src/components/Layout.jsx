import React, { useEffect, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function Layout({ children }) {
    const { theme, toggleTheme } = useTheme();

    // Scroll Progress - optimized spring
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });

    // Scroll parallax for blobs - simplified
    const scrollY = useMotionValue(0);
    const blobY1 = useTransform(scrollY, [0, 1000], [0, -100]);
    const blobY2 = useTransform(scrollY, [0, 1000], [0, -70]);
    const blobY3 = useTransform(scrollY, [0, 1000], [0, -130]);

    // Mouse Parallax - reduced intensity for performance
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Faster spring config
    const springConfig = { damping: 40, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Reduced movement range (50 → 30)
    const moveX1 = useTransform(springX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-30, 30]);

    const moveX2 = useTransform(springX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [20, -20]);

    const moveX3 = useTransform(springX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-15, 15]);

    // Throttled mouse handler for performance
    const handleMouseMove = useCallback((e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
    }, [mouseX, mouseY]);

    // Throttled scroll handler
    const handleScroll = useCallback(() => {
        scrollY.set(window.scrollY);
    }, [scrollY]);

    useEffect(() => {
        // Passive event listeners for better scroll performance
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('scroll', handleScroll);
        };
    }, [handleMouseMove, handleScroll]);

    return (
        <div
            className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${theme === 'dark' ? 'selection:bg-violet-500/30 selection:text-violet-200' : 'selection:bg-pink-200 selection:text-pink-900'}`}
        >
            {/* Scroll Progress Bar */}
            <motion.div
                style={{ scaleX }}
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 origin-left z-[100]"
            />

            {/* Dynamic Background - GPU optimized */}
            <div className="fixed inset-0 z-0 pointer-events-none will-change-transform">
                {/* Aurora Blobs */}
                <motion.div
                    style={{ x: moveX1, y: blobY1 }}
                    className="aurora-blob w-[500px] h-[500px] -top-32 -left-32 bg-[var(--aurora-1)] opacity-50"
                />
                <motion.div
                    style={{ x: moveX2, y: blobY2 }}
                    className="aurora-blob w-[400px] h-[400px] top-20 right-0 bg-[var(--aurora-2)] opacity-40"
                />
                <motion.div
                    style={{ x: moveX3, y: blobY3 }}
                    className="aurora-blob w-[600px] h-[600px] -bottom-40 left-1/4 bg-[var(--aurora-3)] opacity-35"
                />

                {/* Noise Overlay */}
                <div
                    className="absolute inset-0 z-10 opacity-[0.02] pointer-events-none mix-blend-overlay"
                    style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
                />
            </div>

            {/* Main Content */}
            <main className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24 flex flex-col gap-8 md:gap-12 pb-20">
                {children}
            </main>

            {/* Theme Toggle Button */}
            <button
                onClick={toggleTheme}
                className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--accent-glow)] shadow-lg hover:shadow-xl transition-all cursor-pointer hover:scale-105 active:scale-95"
                aria-label="Toggle theme"
            >
                {theme === 'dark' ? (
                    <Sun size={22} className="text-amber-400" />
                ) : (
                    <Moon size={22} className="text-slate-700" />
                )}
            </button>
        </div>
    );
}
