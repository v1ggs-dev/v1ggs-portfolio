import React from 'react';
import { BentoCard } from './BentoGrid';
import { Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

// Import assets
import asteriskLogo from '../assets/asterisk.jpg';
import globalLogo from '../assets/global-esports.png';

const positions = [
    {
        company: "Riot Games South Asia",
        role: "Community Administrator",
        period: "VALORANT & League of Legends",
        logo: "https://cdn.simpleicons.org/riotgames/black",
        bg: "bg-white"
    },
    {
        company: "Asterisk",
        role: "Community Manager",
        logo: asteriskLogo,
        period: "Operations",
        bg: "bg-white"
    },
    {
        company: "VALORANT",
        role: "Community Moderator",
        period: "Valcord",
        logo: "https://cdn.simpleicons.org/discord/black",
        bg: "bg-white"
    },
    {
        company: "Global Esports",
        role: "Moderator & Broadcast",
        period: "Broadcast",
        logo: globalLogo,
        bg: "bg-white"
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.4
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.98, filter: 'blur(2px)' },
    show: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }
    }
};

export default function Experience() {
    return (
        <BentoCard colSpan={2} rowSpan={1} className="relative overflow-hidden p-6">
            {/* Standardized Header */}
            <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-[var(--accent-glow)]/10 text-[var(--accent-glow)]">
                    <Briefcase size={20} />
                </div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">Experience</h2>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
                {positions.map((job, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="group flex items-start gap-3 p-4 rounded-xl bg-[var(--glass-highlight)] border border-[var(--glass-border)] hover:bg-[var(--glass-border)] transition-all hover:translate-y-[-2px] duration-300"
                    >
                        {/* Logo Container */}
                        <div className={`p-2.5 rounded-lg ${job.bg} shrink-0 shadow-sm overflow-hidden`}>
                            <img src={job.logo} alt={job.company} className="w-6 h-6 object-contain" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-bold text-[var(--text-primary)] truncate leading-tight">{job.company}</h3>
                            <p className="text-sm text-[var(--text-secondary)] font-medium truncate mb-1.5">{job.role}</p>
                            <div className="inline-block px-2 py-0.5 rounded bg-[var(--bg-primary)]/30 border border-[var(--glass-border)]">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">{job.period}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </BentoCard>
    );
}
