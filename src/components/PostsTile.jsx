import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { getFeaturedPosts } from '../data/postsData';
import { useTheme } from '../context/ThemeContext';
import { CATEGORY_STYLES } from '../lib/constants';
import { cn } from '../lib/utils';
import SafeImage from './SafeImage';

export default function PostsTile() {
  const { theme } = useTheme();
  const featuredPosts = getFeaturedPosts().slice(0, 3);

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="border-b border-[var(--border-subtle)] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2
            id="writing-heading"
            className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Writing
          </h2>

          <Link
            to="/posts"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            View all posts
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
          {featuredPosts.map((post, index) => {
            const cat = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.Tech;
            const cover =
              post.imageDark && post.imageLight
                ? theme === 'dark'
                  ? post.imageDark
                  : post.imageLight
                : post.image;

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.36,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  to={`/posts/${post.slug}`}
                  className="group py-7 px-3 -mx-3 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:bg-[var(--bg-surface)] transition-colors duration-200"
                >
                  {cover && (
                    <div className="md:col-span-3 aspect-[16/10] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
                      <SafeImage
                        src={cover}
                        alt={post.title}
                        fallbackLabel={post.category}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className={cn('space-y-3', cover ? 'md:col-span-7' : 'md:col-span-10')}>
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
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                        <Calendar size={12} aria-hidden="true" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                        <Clock size={12} aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-[var(--text-secondary)] max-w-[60ch]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="md:col-span-2 flex md:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      Read
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
