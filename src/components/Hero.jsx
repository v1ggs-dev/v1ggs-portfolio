import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Search } from 'lucide-react';
import SignalGrid from './SignalGrid';
import { SITE } from '../lib/constants';

const ROLES = ['Software & Web', 'Self-Hosted Infra', 'Esports Community Ops'];

function IstLiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: SITE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
      <span
        className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)] animate-pulse"
        aria-hidden="true"
      />
      <span>IN · {time || '--:--:--'} IST</span>
    </span>
  );
}

const lineReveal = {
  hidden: { y: '105%', opacity: 0 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.72,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Hero({ onOpenCommand }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, 38]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="relative w-full overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Interactive architectural blueprint grid */}
      <div className="absolute inset-0 z-0">
        <SignalGrid />
      </div>

      {/* Subtle horizontal rule draw across bottom of hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Left column: Monumental display headline & narrative */}
          <div className="lg:col-span-8 flex flex-col gap-7">
            <h1 className="font-display font-extrabold text-[clamp(2.65rem,6.6vw,5.4rem)] leading-[0.98] tracking-[-0.038em] text-[var(--text-primary)]">
              <span className="sr-only">
                Vignesh Bordikar (v1ggs) — building resilient software and gaming communities.
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-1">
                <motion.span
                  custom={0.04}
                  initial="hidden"
                  animate="visible"
                  variants={lineReveal}
                  className="block"
                >
                  Building software
                </motion.span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-1">
                <motion.span
                  custom={0.13}
                  initial="hidden"
                  animate="visible"
                  variants={lineReveal}
                  className="block"
                >
                  &amp; communities
                </motion.span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden pb-1">
                <motion.span
                  custom={0.22}
                  initial="hidden"
                  animate="visible"
                  variants={lineReveal}
                  className="block text-[var(--accent)]"
                >
                  built to last.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-[1.1875rem] leading-[1.6] text-[var(--text-secondary)] max-w-[58ch]"
            >
              I&rsquo;m <strong className="font-semibold text-[var(--text-primary)]">{SITE.name}</strong>{' '}
              ({SITE.handle}), an Electronics and Computer Engineering student who loves understanding systems end to end — from hardware foundations and self-hosted infrastructure to the large-scale gaming communities shaped with Riot Games, Asterisk, and Global Esports.
            </motion.p>

            {/* Primary actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--bg-inverse)] text-[var(--text-inverse)] font-medium text-sm hover:bg-[var(--accent)] hover:text-[var(--accent-on)] transition-colors duration-200 cursor-pointer"
              >
                Explore selected work
                <ArrowDownRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>

              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                GitHub
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-3.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Search size={13} aria-hidden="true" />
                Press <kbd className="px-1.5 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">⌘K</kbd> to jump
              </button>
            </motion.div>
          </div>

          {/* Right column: Architectural portrait plate with factual metadata */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 w-full max-w-sm lg:max-w-none lg:ml-auto"
          >
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-plate)]">
              <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[5/4] overflow-hidden bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
                <img
                  src={SITE.avatarUrl}
                  alt="Vignesh Bordikar (v1ggs)"
                  loading="eager"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Focus
                  </span>
                  <div className="h-5 flex items-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={roleIndex}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="text-sm font-medium text-[var(--text-primary)] whitespace-nowrap"
                      >
                        {ROLES[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Time
                  </span>
                  <IstLiveClock />
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Status
                  </span>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    Open to internships
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom animated rule */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="origin-left h-px w-full bg-[var(--border-strong)] mt-16 lg:mt-20 opacity-40"
        />
      </div>
    </section>
  );
}
