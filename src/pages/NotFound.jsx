import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Search } from 'lucide-react';
import Layout from '../components/Layout';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function NotFound({ onOpenCommand }) {
  useDocumentMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on v1ggs.tech.',
  });

  return (
    <Layout onOpenCommand={onOpenCommand}>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-28 sm:py-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-sm tabular-nums text-[var(--accent)] mb-4">
            404 — Route not found
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.035em] leading-[1.05] text-[var(--text-primary)] mb-5">
            This page isn&rsquo;t on the map.
          </h1>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-[54ch]">
            The link may be outdated or mistyped. Jump back to the homepage, browse published posts, or search with the command palette.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--bg-inverse)] text-[var(--text-inverse)] font-medium text-sm hover:opacity-90 transition-opacity"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
            <Link
              to="/posts"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] text-[var(--text-primary)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <BookOpen size={15} />
              Browse Writing
            </Link>
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] font-mono text-xs hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Search size={14} />
              Open ⌘K
            </button>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
