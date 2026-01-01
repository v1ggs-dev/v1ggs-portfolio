import React, { useState } from 'react';
import { BentoCard } from './BentoGrid';
import { Mail, MessageCircle, Twitter, ArrowUpRight, Send, Check, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const socialLinks = [
    {
        id: "email", // Added ID for logic
        name: "Email",
        value: "v1ggs.tech@gmail.com",
        url: "mailto:v1ggs.tech@gmail.com",
        icon: Mail,
        color: "group-hover:text-red-400",
        bg: "group-hover:bg-red-500/10"
    },
    {
        id: "discord",
        name: "Discord",
        value: "@v1ggs",
        url: "https://discord.com/users/866585839407202305",
        icon: MessageCircle,
        color: "group-hover:text-indigo-400",
        bg: "group-hover:bg-indigo-500/10"
    },
    {
        id: "twitter",
        name: "Twitter",
        value: "@v1ggs_",
        url: "https://x.com/v1ggs_",
        icon: Twitter,
        color: "group-hover:text-sky-400",
        bg: "group-hover:bg-sky-500/10"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.6
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.98, filter: 'blur(3px)' },
    show: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }
    }
};

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e, link) => {
        if (link.id === 'email') {
            e.preventDefault(); // Prevent mailto
            navigator.clipboard.writeText(link.value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <BentoCard colSpan={3} rowSpan={1} className="relative overflow-hidden p-5">
            <div className="relative z-10 w-full flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[var(--accent-glow)]/10 text-[var(--accent-glow)]">
                        <Send size={18} />
                    </div>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">Get in touch</h2>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-3"
                >
                    {socialLinks.map((link, i) => {
                        const isEmail = link.id === 'email';
                        const isCopied = isEmail && copied;

                        return (
                            <a
                                key={i}
                                href={link.url}
                                target={link.name === "Email" ? "_self" : "_blank"}
                                rel="noopener noreferrer"
                                onClick={(e) => handleCopy(e, link)}
                                className="cursor-pointer"
                            >
                                <motion.div
                                    variants={itemVariants}
                                    className="group relative flex items-center justify-between p-4 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-panel)] hover:border-[var(--accent-glow)] transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 rounded-lg bg-[var(--bg-primary)]/50 text-[var(--text-secondary)] transition-colors duration-300 ${isCopied ? 'bg-green-500/10 text-green-500' : `${link.color} ${link.bg}`}`}>
                                            {isCopied ? <Check size={22} /> : <link.icon size={22} />}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors">
                                                {isCopied ? "Copied!" : link.name}
                                            </span>
                                            <span className="text-sm md:text-base font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{link.value}</span>
                                        </div>
                                    </div>

                                    {/* Icon Changes Logic */}
                                    {isEmail ? (
                                        <Copy size={18} className={`text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-all duration-300 ${isCopied ? 'hidden' : ''}`} />
                                    ) : (
                                        <ArrowUpRight size={18} className="text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                                    )}
                                </motion.div>
                            </a>
                        )
                    })}
                </motion.div>
            </div>
        </BentoCard>
    );
}
