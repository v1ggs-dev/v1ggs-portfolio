import React, { useState } from 'react';
import { motion } from 'framer-motion';
import asteriskLogo from '../assets/asterisk.jpg';
import globalLogo from '../assets/global-esports.png';
import { cn } from '../lib/utils';

const POSITIONS = [
  {
    id: 'riot',
    company: 'Riot Games South Asia',
    role: 'Community Administrator',
    context: 'VALORANT & League of Legends',
    logo: 'https://cdn.simpleicons.org/riotgames/000000',
    logoBg: 'bg-white',
    initials: 'RG',
  },
  {
    id: 'asterisk',
    company: 'Asterisk',
    role: 'Community Manager',
    context: 'Operations',
    logo: asteriskLogo,
    logoBg: 'bg-white',
    initials: 'AS',
  },
  {
    id: 'valcord',
    company: 'VALORANT',
    role: 'Community Moderator',
    context: 'Valcord',
    logo: 'https://cdn.simpleicons.org/discord/000000',
    logoBg: 'bg-white',
    initials: 'VL',
  },
  {
    id: 'ge',
    company: 'Global Esports',
    role: 'Moderator & Broadcast',
    context: 'Broadcast',
    logo: globalLogo,
    logoBg: 'bg-white',
    initials: 'GE',
  },
];

function OrgMark({ job }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={cn(
        'w-12 h-12 shrink-0 flex items-center justify-center border border-[var(--border-subtle)] overflow-hidden p-2',
        imgError ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]' : job.logoBg
      )}
    >
      {imgError ? (
        <span className="font-mono text-xs font-semibold">{job.initials}</span>
      ) : (
        <img
          src={job.logo}
          alt={`${job.company} logo`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <h2
              id="experience-heading"
              className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[var(--text-primary)]"
            >
              Experience
            </h2>
            <p className="text-base text-[var(--text-secondary)] max-w-[36ch]">
              Community administration, operations, and broadcast support across high-volume gaming and esports ecosystems.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
            {POSITIONS.map((job, index) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.36,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-6 sm:py-7 px-3 -mx-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--bg-surface)] transition-colors duration-200"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <OrgMark job={job} />
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {job.company}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] truncate">
                      {job.role}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-center shrink-0 px-3 py-1 font-mono text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] group-hover:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] transition-colors">
                  {job.context}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
