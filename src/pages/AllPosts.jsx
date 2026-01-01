import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts, categories } from '../data/postsData';
import { useTheme } from '../context/ThemeContext';

// Category color mapping
const categoryColors = {
    Tech: "from-blue-500 to-cyan-500",
    Gaming: "from-purple-500 to-pink-500",
    Design: "from-orange-500 to-red-500",
    Personal: "from-green-500 to-emerald-500"
};

export default function AllPosts() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const { theme } = useTheme();

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Filter posts
    const filteredPosts = blogPosts.filter(post => {
        const matchesCategory = activeCategory === "All" || post.category === activeCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <Layout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="max-w-4xl mx-auto w-full"
            >
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="mb-6 md:mb-8"
                >
                    <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors mb-4 md:mb-6 group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-2 md:mb-3 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                        My Posts
                    </h1>
                    <p className="text-[var(--text-secondary)] text-base md:text-lg">
                        Thoughts on tech, design, gaming, and community building.
                    </p>
                </motion.div>

                {/* Search & Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="mb-6 md:mb-8 space-y-3 md:space-y-4"
                >
                    {/* Search Bar */}
                    <div className="relative">
                        <Search size={18} className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                        <input
                            type="text"
                            placeholder="Search posts..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 md:pl-12 pr-4 py-2.5 md:py-3 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-glow)] transition-colors text-sm md:text-base"
                        />
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? 'bg-[var(--accent-glow)] text-white'
                                    : 'bg-[var(--glass-panel)] border border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--accent-glow)]'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Posts Grid */}
                <div className="space-y-4">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                            >
                                <Link
                                    to={`/posts/${post.slug}`}
                                    className="group block p-3 md:p-5 rounded-xl md:rounded-2xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--accent-glow)] transition-all duration-300"
                                >
                                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                        {/* Image */}
                                        {(post.imageDark || post.imageLight || post.image) && (
                                            <div className="shrink-0 w-full sm:w-32 md:w-48 h-28 sm:h-24 md:h-32 rounded-lg md:rounded-xl overflow-hidden">
                                                <img
                                                    src={post.imageDark && post.imageLight
                                                        ? (theme === 'dark' ? post.imageDark : post.imageLight)
                                                        : post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>
                                        )}

                                        {/* Content */}
                                        <div className="flex-1 flex flex-col min-w-0">
                                            {/* Category & Featured Badge */}
                                            <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                                                <span className={`px-1.5 md:px-2 py-0.5 rounded text-[10px] md:text-xs bg-gradient-to-r ${categoryColors[post.category]} text-white font-bold uppercase tracking-wide`}>
                                                    {post.category}
                                                </span>
                                                {post.featured && (
                                                    <span className="px-1.5 md:px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] md:text-xs font-bold">
                                                        ★ Featured
                                                    </span>
                                                )}
                                            </div>

                                            {/* Title */}
                                            <h2 className="text-base md:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-glow)] transition-colors mb-1 md:mb-2 line-clamp-2">
                                                {post.title}
                                            </h2>

                                            {/* Excerpt */}
                                            <p className="text-xs md:text-sm text-[var(--text-secondary)] line-clamp-2 mb-2 md:mb-3 flex-1">
                                                {post.excerpt}
                                            </p>

                                            {/* Meta */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 md:gap-4 text-[10px] md:text-xs text-[var(--text-tertiary)]">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={10} className="md:w-3 md:h-3" />
                                                        {post.date}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={10} className="md:w-3 md:h-3" />
                                                        {post.readTime}
                                                    </span>
                                                </div>

                                                <span className="flex items-center gap-1 text-xs md:text-sm font-medium text-[var(--accent-glow)] group-hover:translate-x-1 transition-transform">
                                                    Read <ArrowRight size={12} className="md:w-3.5 md:h-3.5" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12"
                        >
                            <p className="text-[var(--text-tertiary)]">No posts found matching your criteria.</p>
                        </motion.div>
                    )}
                </div>

                {/* Post Count */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-center text-sm text-[var(--text-tertiary)]"
                >
                    Showing {filteredPosts.length} of {blogPosts.length} posts
                </motion.div>

                <div className="h-16" />
            </motion.div>
        </Layout>
    );
}
