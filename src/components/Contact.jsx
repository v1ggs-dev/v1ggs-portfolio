import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import ExhibitionPlate from './ExhibitionPlate';
import { SITE, SOCIAL_LINKS } from '../lib/constants';
import { copyToClipboard } from '../lib/utils';

export default function Contact() {
  const [copyState, setCopyState] = useState('idle'); // 'idle' | 'copied' | 'error'

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(SITE.email);
    setCopyState(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyState('idle'), 2400);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left invitation */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <h2
              id="contact-heading"
              className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.02] text-[var(--text-primary)]"
            >
              Let&rsquo;s build something solid.
            </h2>

            <p className="text-lg text-[var(--text-secondary)] max-w-[46ch]">
              Open to software engineering internships, technical collaborations, and conversations about systems, self-hosting, or gaming communities.
            </p>

            {/* Primary Email Copy Control */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 px-5 py-3.5 bg-[var(--bg-inverse)] text-[var(--text-inverse)] font-medium text-sm hover:bg-[var(--accent)] hover:text-[var(--accent-on)] transition-colors cursor-pointer"
              >
                {copyState === 'copied' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>
                  {copyState === 'copied'
                    ? 'Email copied'
                    : copyState === 'error'
                      ? 'Copy failed — use mail link'
                      : SITE.email}
                </span>
              </button>

              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail size={15} aria-hidden="true" />
                Open mail app
              </a>
            </div>

            <span aria-live="polite" className="sr-only">
              {copyState === 'copied' ? `Copied ${SITE.email} to clipboard` : ''}
            </span>
          </motion.div>

          {/* Right social channels */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {SOCIAL_LINKS.map((link, index) => (
              <ExhibitionPlate
                key={link.id}
                as="a"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="p-5 sm:p-6 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover/plate:text-[var(--accent)] transition-colors">
                      {link.name}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {link.handle}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {link.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--text-muted)] group-hover/plate:text-[var(--accent)] transition-all duration-200 group-hover/plate:translate-x-0.5 group-hover/plate:-translate-y-0.5"
                />
              </ExhibitionPlate>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
