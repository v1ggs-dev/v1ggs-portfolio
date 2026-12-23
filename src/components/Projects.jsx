import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ImageOff } from 'lucide-react';
import ExhibitionPlate from './ExhibitionPlate';
import { projects } from '../data/projectsData';
import { useTheme } from '../context/ThemeContext';
import { SITE } from '../lib/constants';
import { cn } from '../lib/utils';

function ProjectPreview({ previews }) {
  const { theme } = useTheme();
  const [activeId, setActiveId] = useState(previews[0]?.id);
  const [failedIds, setFailedIds] = useState({});

  const active = previews.find((p) => p.id === activeId) || previews[0];
  if (!active) return null;

  const src = theme === 'dark' ? active.imageDark : active.imageLight;
  const failed = failedIds[active.id];

  return (
    <div className="flex flex-col h-full">
      {/* Interactive preview switcher tabs */}
      <div
        role="tablist"
        aria-label="Project preview views"
        className="flex flex-wrap items-center gap-1 p-2 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      >
        {previews.map((preview) => {
          const isSelected = preview.id === active.id;
          return (
            <button
              key={preview.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(preview.id)}
              className={cn(
                'relative px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer',
                isSelected
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="project-preview-tab"
                  className="absolute inset-0 bg-[var(--bg-surface)] border border-[var(--border-strong)]"
                  transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                />
              )}
              <span className="relative z-10">{preview.label}</span>
            </button>
          );
        })}
      </div>

      {/* Preview frame */}
      <div className="relative flex-1 min-h-[240px] sm:min-h-[320px] bg-[var(--bg-elevated)] overflow-hidden">
        <AnimatePresence mode="wait">
          {failed ? (
            <motion.div
              key={`${active.id}-fallback`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[var(--text-muted)] p-6 text-center"
            >
              <ImageOff size={24} aria-hidden="true" />
              <p className="text-sm">Preview image unavailable right now.</p>
            </motion.div>
          ) : (
            <motion.img
              key={`${active.id}-${theme}`}
              src={src}
              alt={active.alt}
              loading="lazy"
              onError={() =>
                setFailedIds((prev) => ({ ...prev, [active.id]: true }))
              }
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-top"
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const additional = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border-subtle)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14">
          <h2
            id="work-heading"
            className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Selected Work
          </h2>
          <p className="text-base text-[var(--text-secondary)] max-w-[42ch]">
            Production systems and self-hosted tools built to solve real problems I ran into myself.
          </p>
        </div>

        {/* Featured Exhibition Plates */}
        <div className="space-y-8">
          {featured.map((project) => (
            <ExhibitionPlate
              key={project.id}
              as="article"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left spec column */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 lg:border-r border-b lg:border-b-0 border-[var(--border-subtle)]">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--status-live)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
                        {project.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {project.summary}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <Check
                            size={15}
                            aria-hidden="true"
                            className="shrink-0 mt-1 text-[var(--accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-6">
                    {/* Stack metadata */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] bg-[var(--bg-canvas)] border border-[var(--border-subtle)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {project.links.postSlug && (
                        <Link
                          to={`/posts/${project.links.postSlug}`}
                          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--bg-inverse)] text-[var(--text-inverse)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[var(--accent-on)] transition-colors"
                        >
                          Read write-up
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          Source
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.links.docs && (
                        <a
                          href={project.links.docs}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                        >
                          Docs
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right interactive visual preview */}
                <div className="lg:col-span-7 flex flex-col">
                  <ProjectPreview previews={project.previews} />
                </div>
              </div>
            </ExhibitionPlate>
          ))}
        </div>

        {/* Additional projects + honest GitHub index row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {additional.map((project) => (
            <ExhibitionPlate
              key={project.id}
              as="article"
              className="p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
                  <span>{project.status}</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{project.tagline}</p>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
                <span className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                  {project.stack.join(' · ')}
                </span>
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] shrink-0 hover:underline"
                  >
                    Repo <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </ExhibitionPlate>
          ))}

          {/* Honest GitHub archive link (full width when no additional items yet) */}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group bracket-frame flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors duration-200',
              additional.length === 0 && 'md:col-span-2'
            )}
          >
            <div className="space-y-1">
              <h3 className="font-display font-semibold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                More repositories on GitHub
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Follow ongoing experiments, tooling, and open-source work at {SITE.githubHandle}.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-primary)] group-hover:text-[var(--accent)] shrink-0 transition-colors">
              github.com/v1ggs-dev
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
