import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Share2 } from 'lucide-react';
import Layout from '../components/Layout';
import MarkdownRenderer, { extractHeadings } from '../components/MarkdownRenderer';
import { getPostBySlug, getRelatedPosts, blogPosts } from '../data/postsData';
import { useTheme } from '../context/ThemeContext';
import { CATEGORY_STYLES } from '../lib/constants';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { cn, copyToClipboard } from '../lib/utils';
import SafeImage from '../components/SafeImage';

export default function PostView({ onOpenCommand }) {
  const { slug } = useParams();
  const { theme } = useTheme();
  const post = getPostBySlug(slug);
  const [shareStatus, setShareStatus] = useState('idle'); // 'idle' | 'copied'
  const [activeHeadingId, setActiveHeadingId] = useState('');

  useDocumentMeta({
    title: post ? post.title : 'Post Not Found',
    description: post ? post.excerpt : 'The requested article could not be found.',
  });

  const headings = useMemo(() => extractHeadings(post?.content || ''), [post?.content]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Highlight active TOC heading while scrolling
  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (!post) {
    return (
      <Layout onOpenCommand={onOpenCommand}>
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-28 text-center">
          <p className="font-mono text-xs text-[var(--accent)] mb-3">404</p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)] mb-4">
            Post not found
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            The article you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
          </p>
          <Link
            to="/posts"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--bg-inverse)] text-[var(--text-inverse)] text-sm font-medium hover:bg-[var(--accent)] hover:text-[var(--accent-on)] transition-colors"
          >
            <ArrowLeft size={15} />
            Back to all posts
          </Link>
        </section>
      </Layout>
    );
  }

  const cat = CATEGORY_STYLES[post.category] || CATEGORY_STYLES.Tech;
  const cover =
    post.imageDark && post.imageLight
      ? theme === 'dark'
        ? post.imageDark
        : post.imageLight
      : post.image;

  const relatedPosts = getRelatedPosts(post.id, post.category);
  const currentIndex = blogPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
        // Fall through to clipboard copy
      }
    }

    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setShareStatus('copied');
      window.setTimeout(() => setShareStatus('idle'), 2200);
    }
  };

  return (
    <Layout onOpenCommand={onOpenCommand}>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16"
      >
        <Link
          to="/posts"
          className="group inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors mb-10"
        >
          <ArrowLeft
            size={15}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-1"
          />
          All writing
        </Link>

        {/* Article Header */}
        <header className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-5">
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

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)] mb-5">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)] mb-6 max-w-[60ch]">
            {post.excerpt}
          </p>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs font-mono text-[var(--text-secondary)] transition-colors cursor-pointer"
          >
            {shareStatus === 'copied' ? (
              <>
                <Check size={13} className="text-[var(--status-live)]" aria-hidden="true" />
                <span className="text-[var(--status-live)]">Link copied</span>
              </>
            ) : (
              <>
                <Share2 size={13} aria-hidden="true" />
                <span>Share article</span>
              </>
            )}
          </button>
          <span aria-live="polite" className="sr-only">
            {shareStatus === 'copied' ? 'Article link copied to clipboard' : ''}
          </span>
        </header>

        {/* Cover image */}
        {cover && (
          <div className="mb-12 border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
            <SafeImage
              src={cover}
              alt={post.title}
              loading="eager"
              fallbackLabel="Cover image unavailable"
              className="w-full max-h-[520px] object-cover block"
              fallbackClassName="w-full aspect-[16/7] max-h-[340px]"
            />
          </div>
        )}

        {/* Body + Sticky Desktop TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 max-w-[68ch] min-w-0">
            <MarkdownRenderer content={post.content} theme={theme} />
          </div>

          {headings.length > 0 && (
            <aside className="hidden lg:block lg:col-span-4">
              <nav
                aria-label="Table of contents"
                className="sticky top-24 pl-6 border-l border-[var(--border-subtle)]"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-4">
                  On this page
                </p>
                <ul className="space-y-2.5">
                  {headings.map((heading) => {
                    const isActive = activeHeadingId === heading.id;
                    return (
                      <li key={heading.id} className={heading.level === 3 ? 'pl-3' : ''}>
                        <a
                          href={`#${heading.id}`}
                          className={cn(
                            'text-sm block transition-colors leading-snug',
                            isActive
                              ? 'text-[var(--accent)] font-medium'
                              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          {heading.text}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          )}
        </div>

        {/* Prev / Next navigation */}
        {(prevPost || nextPost) && (
          <nav
            aria-label="Post pagination"
            className="mt-16 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevPost ? (
              <Link
                to={`/posts/${prevPost.slug}`}
                className="group p-5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors"
              >
                <span className="font-mono text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1 mb-2">
                  <ArrowLeft size={12} aria-hidden="true" /> Previous
                </span>
                <p className="font-display font-semibold text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPost && (
              <Link
                to={`/posts/${nextPost.slug}`}
                className="group p-5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors sm:text-right"
              >
                <span className="font-mono text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1 mb-2">
                  Next <ArrowRight size={12} aria-hidden="true" />
                </span>
                <p className="font-display font-semibold text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {nextPost.title}
                </p>
              </Link>
            )}
          </nav>
        )}

        {/* Related Posts — properly handles imageDark / imageLight */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-8 border-t border-[var(--border-subtle)]">
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-6">
              More in {post.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((related) => {
                const relatedCover =
                  related.imageDark && related.imageLight
                    ? theme === 'dark'
                      ? related.imageDark
                      : related.imageLight
                    : related.image;

                return (
                  <Link
                    key={related.id}
                    to={`/posts/${related.slug}`}
                    className="group p-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] transition-colors flex items-center gap-4"
                  >
                    {relatedCover && (
                      <SafeImage
                        src={relatedCover}
                        alt={related.title}
                        compact
                        className="w-20 h-14 object-cover border border-[var(--border-subtle)] shrink-0"
                        fallbackClassName="w-20 h-14 border border-[var(--border-subtle)] shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                        {related.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {related.excerpt}
                      </p>
                    </div>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors"
                    />
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </motion.article>
    </Layout>
  );
}
