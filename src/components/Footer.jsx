import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SITE, SOCIAL_LINKS } from '../lib/constants';

function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: SITE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setTime(formatter.format(new Date()));
    };
    format();
    const id = window.setInterval(format, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
      <span
        className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)] animate-pulse"
        aria-hidden="true"
      />
      {SITE.locationLabel} {time || '--:--:--'}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
            <span className="font-display font-bold text-base tracking-tight text-[var(--text-primary)]">
              {SITE.name} ({SITE.handle})
            </span>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            Self-hosted on {SITE.domain}. Built with React, Vite &amp; Docker.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/posts"
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            Writing
          </Link>
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              {link.name}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
        </div>

        <LiveClock />
      </div>
    </footer>
  );
}
