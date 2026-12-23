import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Home,
  Briefcase,
  FolderGit2,
  BookOpen,
  Mail,
  Sun,
  Moon,
  ArrowUpRight,
  Copy,
  Check,
  X,
} from 'lucide-react';
import { blogPosts } from '../data/postsData';
import { projects } from '../data/projectsData';
import { useTheme } from '../context/ThemeContext';
import { SITE } from '../lib/constants';
import { cn, copyToClipboard } from '../lib/utils';

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const jumpToSection = (sectionId) => {
    onClose();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const items = useMemo(() => {
    const base = [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home',
        hint: '/',
        icon: Home,
        action: () => {
          onClose();
          navigate('/');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Work',
        hint: 'Projects',
        icon: FolderGit2,
        action: () => jumpToSection('work'),
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience',
        hint: 'Roles',
        icon: Briefcase,
        action: () => jumpToSection('experience'),
      },
      {
        id: 'nav-posts',
        group: 'Navigate',
        label: 'All Writing',
        hint: '/posts',
        icon: BookOpen,
        action: () => {
          onClose();
          navigate('/posts');
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        hint: 'Links',
        icon: Mail,
        action: () => jumpToSection('contact'),
      },
    ];

    const projectItems = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.stack.slice(0, 2).join(' · '),
      icon: FolderGit2,
      action: () => {
        onClose();
        if (project.links?.postSlug) {
          navigate(`/posts/${project.links.postSlug}`);
        } else if (project.links?.github) {
          window.open(project.links.github, '_blank', 'noopener,noreferrer');
        }
      },
    }));

    const postItems = blogPosts.map((post) => ({
      id: `post-${post.id}`,
      group: 'Writing',
      label: post.title,
      hint: post.category,
      icon: BookOpen,
      action: () => {
        onClose();
        navigate(`/posts/${post.slug}`);
      },
    }));

    const actions = [
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email copied!' : `Copy email (${SITE.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        action: async () => {
          const ok = await copyToClipboard(SITE.email);
          if (ok) {
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 650);
          }
        },
      },
      {
        id: 'ext-github',
        group: 'External',
        label: 'GitHub',
        hint: SITE.githubHandle,
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(SITE.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'ext-twitter',
        group: 'External',
        label: 'X / Twitter',
        hint: SITE.twitterHandle,
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(SITE.twitterUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'ext-discord',
        group: 'External',
        label: 'Discord',
        hint: SITE.discordHandle,
        icon: ArrowUpRight,
        action: () => {
          onClose();
          window.open(SITE.discordUrl, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...base, ...projectItems, ...postItems, ...actions];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, copiedEmail, location.pathname]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Reset state & lock body scroll when open
  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
    };
  }, [open]);

  // Clamp activeIndex cleanly
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  // Keep active row visible
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  // Group filtered items while preserving global indices
  const grouped = useMemo(() => {
    const groups = [];
    let runningIndex = 0;
    const byGroup = new Map();

    filtered.forEach((item) => {
      if (!byGroup.has(item.group)) byGroup.set(item.group, []);
      byGroup.get(item.group).push({ ...item, flatIndex: runningIndex++ });
    });

    byGroup.forEach((entries, groupName) => {
      groups.push({ name: groupName, entries });
    });

    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/55 backdrop-blur-[3px]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)] overflow-hidden"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 px-4 border-b border-[var(--border-subtle)]">
              <Search size={17} className="text-[var(--text-muted)] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, post, or action..."
                aria-label="Search commands"
                className="w-full py-4 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm sm:text-base focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[55vh] overflow-y-auto py-2">
              {grouped.length === 0 ? (
                <div className="py-12 text-center text-sm text-[var(--text-muted)]">
                  No matches for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <div className="px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {group.name}
                    </div>
                    {group.entries.map((entry) => {
                      const Icon = entry.icon;
                      const isSelected = entry.flatIndex === activeIndex;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          data-index={entry.flatIndex}
                          onMouseEnter={() => setActiveIndex(entry.flatIndex)}
                          onClick={entry.action}
                          className={cn(
                            'w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer',
                            isSelected
                              ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <Icon
                              size={15}
                              aria-hidden="true"
                              className={cn(
                                'shrink-0',
                                isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                              )}
                            />
                            <span className="text-sm font-medium truncate">{entry.label}</span>
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                            {entry.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <span className="hidden sm:inline">{SITE.domain}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
