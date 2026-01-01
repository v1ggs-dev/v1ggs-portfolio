import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2, ArrowRight, Copy, Check } from 'lucide-react';
import { getPostBySlug, getRelatedPosts, blogPosts } from '../data/postsData';
import { useTheme } from '../context/ThemeContext';


// Code block component with copy button
function CodeBlock({ language, code }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="my-4 rounded-xl overflow-hidden border border-[var(--glass-border)]">
            <div className="px-4 py-2 bg-[var(--glass-panel)] border-b border-[var(--glass-border)] flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-tertiary)]">
                    {language || 'code'}
                </span>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-highlight)] transition-all"
                >
                    {copied ? (
                        <>
                            <Check size={14} className="text-green-500" />
                            <span className="text-green-500">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy size={14} />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            <pre className="p-4 bg-[var(--glass-panel)] overflow-x-auto">
                <code className="text-sm font-mono text-[var(--text-primary)] whitespace-pre leading-relaxed" style={{ fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace" }}>
                    {code}
                </code>
            </pre>
        </div>
    );
}

// Category color mapping
const categoryColors = {
    Tech: "from-blue-500 to-cyan-500",
    Gaming: "from-purple-500 to-pink-500",
    Design: "from-orange-500 to-red-500",
    Personal: "from-green-500 to-emerald-500"
};

// Simple markdown renderer
function renderMarkdown(content, theme = 'dark') {
    if (!content) return null;

    const lines = content.split('\n');
    const elements = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];


        // Code blocks (```)
        if (line.trim().startsWith('```')) {
            const language = line.trim().slice(3);
            const codeLines = [];
            i++;
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                codeLines.push(lines[i]);
                i++;
            }
            const codeContent = codeLines.join('\n');
            elements.push(
                <CodeBlock key={elements.length} language={language} code={codeContent} />
            );
            i++;
            continue;
        }

        // Tables
        if (line.includes('|') && line.trim().startsWith('|')) {
            const tableRows = [];
            let isHeader = true;

            while (i < lines.length && lines[i].includes('|')) {
                const row = lines[i].trim();

                // Skip separator row (|---|---|)
                if (row.match(/^\|[\s\-:|]+\|$/)) {
                    i++;
                    continue;
                }

                const cells = row.split('|').filter(cell => cell.trim() !== '');
                tableRows.push({ cells, isHeader });
                isHeader = false;
                i++;
            }

            elements.push(
                <div key={elements.length} className="my-6 -mx-4 md:mx-0 overflow-x-auto">
                    <div className="min-w-full px-4 md:px-0">
                        <div className="rounded-xl border border-[var(--glass-border)] overflow-hidden">
                            <table className="w-full text-xs md:text-sm">
                                <thead>
                                    <tr className="bg-[var(--glass-panel)]">
                                        {tableRows[0]?.cells.map((cell, idx) => (
                                            <th key={idx} className="px-4 py-3 text-left font-semibold text-[var(--text-primary)] border-b border-[var(--glass-border)]">
                                                {cell.trim()}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableRows.slice(1).map((row, rowIdx) => (
                                        <tr key={rowIdx} className="border-b border-[var(--glass-border)] last:border-0 hover:bg-[var(--glass-highlight)] transition-colors">
                                            {row.cells.map((cell, cellIdx) => (
                                                <td key={cellIdx} className="px-4 py-3 text-[var(--text-secondary)]"
                                                    dangerouslySetInnerHTML={{ __html: processInlineMarkdown(cell.trim()) }} />
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            );
            continue;
        }

        // Horizontal rule
        if (line.trim() === '---') {
            elements.push(
                <hr key={elements.length} className="my-8 border-0 h-px bg-gradient-to-r from-transparent via-[var(--glass-border)] to-transparent" />
            );
            i++;
            continue;
        }

        // Headers
        if (line.startsWith('#### ')) {
            elements.push(
                <h4 key={elements.length} className="text-lg font-semibold text-[var(--text-primary)] mt-5 mb-2">
                    {line.slice(5)}
                </h4>
            );
            i++;
            continue;
        }
        if (line.startsWith('### ')) {
            elements.push(
                <h3 key={elements.length} className="text-xl font-semibold text-[var(--text-primary)] mt-6 mb-3">
                    {line.slice(4)}
                </h3>
            );
            i++;
            continue;
        }
        if (line.startsWith('## ')) {
            elements.push(
                <h2 key={elements.length} className="text-2xl font-bold text-[var(--text-primary)] mt-8 mb-4">
                    {line.slice(3)}
                </h2>
            );
            i++;
            continue;
        }

        // List items
        if (line.startsWith('- ')) {
            elements.push(
                <li key={elements.length} className="text-[var(--text-secondary)] ml-6 mb-1.5 list-disc"
                    dangerouslySetInnerHTML={{ __html: processInlineMarkdown(line.slice(2)) }} />
            );
            i++;
            continue;
        }
        if (line.match(/^\d+\. /)) {
            elements.push(
                <li key={elements.length} className="text-[var(--text-secondary)] ml-6 mb-1.5 list-decimal"
                    dangerouslySetInnerHTML={{ __html: processInlineMarkdown(line.replace(/^\d+\. /, '')) }} />
            );
            i++;
            continue;
        }

        // Empty lines
        if (line.trim() === '') {
            elements.push(<div key={elements.length} className="h-3" />);
            i++;
            continue;
        }

        // Theme-aware images: ![alt](theme:darkUrl|lightUrl)
        const themeImageMatch = line.match(/^!\[([^\]]*)\]\(theme:([^|]+)\|([^)]+)\)$/);
        if (themeImageMatch) {
            const [, alt, darkUrl, lightUrl] = themeImageMatch;
            const imageUrl = theme === 'dark' ? darkUrl : lightUrl;
            elements.push(
                <figure key={elements.length} className="my-8">
                    <div className="rounded-xl overflow-hidden border border-[var(--glass-border)] bg-[var(--glass-panel)]">
                        <img
                            src={imageUrl}
                            alt={alt}
                            className="w-full h-auto"
                            loading="lazy"
                        />
                    </div>
                    {alt && (
                        <figcaption className="mt-3 text-center text-sm text-[var(--text-tertiary)] italic">
                            {alt}
                        </figcaption>
                    )}
                </figure>
            );
            i++;
            continue;
        }

        // Regular images: ![alt](url)
        const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (imageMatch) {
            const [, alt, url] = imageMatch;
            elements.push(
                <figure key={elements.length} className="my-8">
                    <div className="rounded-xl overflow-hidden border border-[var(--glass-border)] bg-[var(--glass-panel)]">
                        <img src={url} alt={alt} className="w-full h-auto" loading="lazy" />
                    </div>
                    {alt && (
                        <figcaption className="mt-3 text-center text-sm text-[var(--text-tertiary)] italic">
                            {alt}
                        </figcaption>
                    )}
                </figure>
            );
            i++;
            continue;
        }

        // Regular paragraphs
        elements.push(
            <p key={elements.length} className="text-[var(--text-secondary)] leading-relaxed mb-3 break-words"
                dangerouslySetInnerHTML={{ __html: processInlineMarkdown(line) }} />
        );
        i++;
    }

    return elements;
}

// Process inline markdown (bold, italic, code, links)
function processInlineMarkdown(text) {
    return text
        // Links: [text](url)
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[var(--accent-glow)] hover:underline">$1</a>')
        // Bold
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[var(--text-primary)] font-semibold">$1</strong>')
        // Italic
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        // Inline code
        .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[var(--glass-panel)] text-[var(--accent-glow)] text-sm font-mono border border-[var(--glass-border)]">$1</code>');
}


export default function PostView() {
    const { slug } = useParams();

    const { theme } = useTheme();
    const post = getPostBySlug(slug);

    // Scroll to top when post changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return (
            <Layout>
                <div className="max-w-3xl mx-auto text-center py-20">
                    <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">Post Not Found</h1>
                    <p className="text-[var(--text-secondary)] mb-8">The post you're looking for doesn't exist.</p>
                    <Link to="/posts" className="text-[var(--accent-glow)] hover:underline">
                        ← Back to all posts
                    </Link>
                </div>
            </Layout>
        );
    }

    const relatedPosts = getRelatedPosts(post.id, post.category);

    const handleShare = async () => {
        if (navigator.share) {
            await navigator.share({
                title: post.title,
                text: post.excerpt,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    // Find prev/next posts
    const currentIndex = blogPosts.findIndex(p => p.id === post.id);
    const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
    const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

    return (
        <Layout>
            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-3xl mx-auto min-w-0 overflow-hidden"
            >
                {/* Back Link */}
                <Link to="/posts" className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors mb-6 md:mb-8 group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Posts
                </Link>

                {/* Header */}
                <header className="mb-6 md:mb-8">
                    {/* Category Badge */}
                    <div className={`inline-block px-2.5 py-1 md:px-3 md:py-1.5 rounded-lg bg-gradient-to-r ${categoryColors[post.category]} text-white text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3 md:mb-4`}>
                        {post.category}
                    </div>

                    {/* Title */}
                    <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-[var(--text-primary)] mb-3 md:mb-4 leading-tight">
                        {post.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="text-base md:text-lg text-[var(--text-secondary)] mb-4 md:mb-6">
                        {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-[var(--text-tertiary)]">
                        <span className="flex items-center gap-1.5">
                            <Calendar size={12} className="md:w-3.5 md:h-3.5" />
                            {post.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={12} className="md:w-3.5 md:h-3.5" />
                            {post.readTime}
                        </span>
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-1.5 hover:text-[var(--accent-glow)] transition-colors ml-auto"
                        >
                            <Share2 size={12} className="md:w-3.5 md:h-3.5" />
                            Share
                        </button>
                    </div>
                </header>

                {/* Cover Image */}
                {(post.imageDark || post.imageLight || post.image) && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mb-8 md:mb-10 rounded-xl md:rounded-2xl overflow-hidden border border-[var(--glass-border)]"
                    >
                        <img
                            src={post.imageDark && post.imageLight
                                ? (theme === 'dark' ? post.imageDark : post.imageLight)
                                : post.image}
                            alt={post.title}
                            className="w-full h-48 md:h-64 lg:h-80 object-cover"
                        />
                    </motion.div>
                )}

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="prose prose-lg max-w-none overflow-x-hidden"
                >
                    {renderMarkdown(post.content, theme)}
                </motion.div>

                {/* Divider */}
                <div className="my-8 md:my-12 h-px bg-gradient-to-r from-transparent via-[var(--glass-border)] to-transparent" />

                {/* Prev/Next Navigation */}
                <nav className="flex flex-col sm:flex-row justify-between gap-3 md:gap-4 mb-8 md:mb-12">
                    {prevPost ? (
                        <Link
                            to={`/posts/${prevPost.slug}`}
                            className="group flex-1 p-3 md:p-4 rounded-lg md:rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--accent-glow)] transition-all"
                        >
                            <span className="text-[10px] md:text-xs text-[var(--text-tertiary)] flex items-center gap-1 mb-1">
                                <ArrowLeft size={10} className="md:w-3 md:h-3" /> Previous
                            </span>
                            <span className="text-sm md:text-base text-[var(--text-primary)] font-semibold group-hover:text-[var(--accent-glow)] transition-colors line-clamp-1">
                                {prevPost.title}
                            </span>
                        </Link>
                    ) : <div className="hidden sm:block flex-1" />}

                    {nextPost ? (
                        <Link
                            to={`/posts/${nextPost.slug}`}
                            className="group flex-1 p-3 md:p-4 rounded-lg md:rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--accent-glow)] transition-all sm:text-right"
                        >
                            <span className="text-[10px] md:text-xs text-[var(--text-tertiary)] flex items-center gap-1 sm:justify-end mb-1">
                                Next <ArrowRight size={10} className="md:w-3 md:h-3" />
                            </span>
                            <span className="text-sm md:text-base text-[var(--text-primary)] font-semibold group-hover:text-[var(--accent-glow)] transition-colors line-clamp-1">
                                {nextPost.title}
                            </span>
                        </Link>
                    ) : <div className="hidden sm:block flex-1" />}
                </nav>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <section className="mb-8 md:mb-12">
                        <h3 className="text-lg md:text-xl font-bold text-[var(--text-primary)] mb-4 md:mb-6">
                            More in {post.category}
                        </h3>
                        <div className="grid gap-3 md:gap-4">
                            {relatedPosts.map((related) => (
                                <Link
                                    key={related.id}
                                    to={`/posts/${related.slug}`}
                                    className="group p-4 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--accent-glow)] transition-all flex items-center gap-4"
                                >
                                    {related.image && (
                                        <img
                                            src={related.image}
                                            alt={related.title}
                                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                                        />
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-glow)] transition-colors line-clamp-1">
                                            {related.title}
                                        </h4>
                                        <p className="text-sm text-[var(--text-tertiary)] line-clamp-1">
                                            {related.excerpt}
                                        </p>
                                    </div>
                                    <ArrowRight size={16} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent-glow)] transition-colors shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                <div className="h-8" />
            </motion.article>
        </Layout>
    );
}
