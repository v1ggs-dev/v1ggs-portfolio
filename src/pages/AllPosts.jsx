import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, Search, X } from 'lucide-react';
import Layout from '../components/Layout';
import { blogPosts, categories } from '../data/postsData';
import { useTheme } from '../context/ThemeContext';
import { CATEGORY_STYLES } from '../lib/constants';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { cn } from '../lib/utils';
import SafeImage from '../components/SafeImage';

export default function AllPosts({ onOpenCommand }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { theme } = useTheme();

  useDocumentMeta({
    title: 'Writing',
    description:
      'Technical write-ups, self-hosting projects, and notes on engineering, design, and gaming communities by Vignesh Bordikar (v1ggs).',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const hasActiveFilters = activeCategory !== 'All' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <Layout onOpenCommand={onOpenCommand}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {/* Back link & Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-8"
          >
            <ArrowLeft
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to home
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.035em] text-[var(--text-primary)]">
                Writing
              </h1>
              <p className="text-lg text-[var(--text-secondary)] max-w-[50ch]">
                Project write-ups, self-hosting notes, and thoughts on building software and gaming communities.
              </p>
            </div>
            <span
              aria-live="polite"
              className="font-mono text-xs tabular-nums text-[var(--text-muted)] shrink-0"
            >
              {filteredPosts.length} of {blogPosts.length}{' '}
              {blogPosts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
        </motion.div>

        {/* Search & Category tabs */}
        <div className="mb-10 space-y-4 pb-8 border-b border-[var(--border-subtle)]">
          <div className="relative">
            <label htmlFor="post-search" className="sr-only">
              Search posts
            </label>
            <Search
              size={17}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              id="post-search"
              type="text"
              role="searchbox"
              placeholder="Search by title, topic, or summary..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-11 py-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm sm:text-base transition-colors focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter posts by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative px-4 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer',
                    isSelected
                      ? 'text-[var(--text-inverse)] border-[var(--bg-inverse)]'
                      : 'text-[var(--text-secondary)] border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="posts-category-pill"
                      className="absolute inset-0 bg-[var(--bg-inverse)]"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Post List */}
        <AnimatePresence mode="wait">
          {filteredPosts.length > 0 ? (
            <motion.div
              key={`list-${activeCategory}-${searchQuery}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-[var(--border-subtle)]"
            >
              {filteredPosts.map((post) => {
                const cat = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.Tech;
                const cover =
                  post.imageDark && post.imageLight
                    ? theme === 'dark'
                      ? post.imageDark
                      : post.imageLight
                    : post.image;

                return (
                  <article key={post.id}>
                    <Link
                      to={`/posts/${post.slug}`}
                      className="group py-7 px-3 -mx-3 flex flex-col sm:flex-row gap-6 items-start sm:items-center hover:bg-[var(--bg-surface)] transition-colors duration-200"
                    >
                      {cover && (
                        <div className="shrink-0 w-full sm:w-52 aspect-[16/10] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
                          <SafeImage
                            src={cover}
                            alt={post.title}
                            fallbackLabel={post.category}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 px-2.5 py-0.5 border font-mono text-[11px] font-medium',
                              cat.badge
                            )}
                          >
                            <span className={cn('w-1.5 h-1.5 rounded-full', cat.dot)} aria-hidden="true" />
                            {post.category}
                          </span>
                          {post.featured && (
                            <span className="font-mono text-[11px] text-[var(--accent)]">
                              Featured
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                            <Calendar size={12} aria-hidden="true" />
                            {post.date}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                            <Clock size={12} aria-hidden="true" />
                            {post.readTime}
                          </span>
                        </div>

                        <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {post.title}
                        </h2>

                        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-[62ch]">
                          {post.excerpt}
                        </p>
                      </div>

                      <span className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] shrink-0 transition-colors">
                        Read
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="py-20 text-center border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] px-6"
            >
              <p className="font-display font-semibold text-lg text-[var(--text-primary)] mb-2">
                No matching posts
              </p>
              <p className="text-sm text-[var(--text-secondary)] mb-6">
                Nothing matched &ldquo;{searchQuery || activeCategory}&rdquo;. Try another keyword or clear your filters.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 bg-[var(--bg-inverse)] text-[var(--text-inverse)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[var(--accent-on)] transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
