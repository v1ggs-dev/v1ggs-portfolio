import React from 'react';
import { ArrowRight, Star, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BentoCard } from './BentoGrid';
import { getFeaturedPosts } from '../data/postsData';

// Category color mapping
const categoryColors = {
    Tech: "from-blue-500 to-cyan-500",
    Gaming: "from-purple-500 to-pink-500",
    Design: "from-orange-500 to-red-500",
    Personal: "from-green-500 to-emerald-500"
};

export default function PostsTile() {
    const featuredPosts = getFeaturedPosts().slice(0, 3);

    return (
        <BentoCard colSpan={1} rowSpan={1} className="relative overflow-hidden flex flex-col p-6">
            {/* Standardized Header */}
            <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-[var(--accent-glow)]/10 text-[var(--accent-glow)]">
                    <Star size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">Featured Posts</h2>
            </div>

            {/* Featured Posts List */}
            <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                {featuredPosts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Link
                            to={`/posts/${post.slug}`}
                            className="group block p-3 -mx-1 rounded-xl hover:bg-[var(--glass-highlight)] transition-all duration-300"
                        >
                            <div className="flex items-start gap-3">
                                {/* Category Badge */}
                                <span className={`shrink-0 px-2 py-0.5 rounded-md bg-gradient-to-r ${categoryColors[post.category]} text-white text-[10px] font-bold uppercase tracking-wide`}>
                                    {post.category}
                                </span>

                                <div className="flex-1 min-w-0">
                                    {/* Title */}
                                    <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-glow)] transition-colors line-clamp-1">
                                        {post.title}
                                    </h3>

                                    {/* Meta */}
                                    <div className="flex items-center gap-2 mt-1 text-[10px] text-[var(--text-tertiary)]">
                                        <Calendar size={10} />
                                        <span>{post.date}</span>
                                        <span>·</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <ArrowRight size={14} className="shrink-0 text-[var(--text-tertiary)] group-hover:text-[var(--accent-glow)] group-hover:translate-x-1 transition-all mt-0.5" />
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {/* View All Button */}
            <Link to="/posts" className="flex items-center justify-end gap-2 text-[var(--accent-glow)] font-semibold text-sm hover:text-[var(--text-primary)] transition-colors duration-300 mt-3 group">
                View All Posts <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
        </BentoCard>
    );
}
