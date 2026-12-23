import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, onOpenCommand }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left z-50 pointer-events-none"
      />

      <Navbar onOpenCommand={onOpenCommand} />

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
}
