import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BentoCard } from './BentoGrid';
import avatarImg from '../assets/avatar.jpg';

// Constants
const TIMEZONE = 'Asia/Kolkata';
const TITLES = ["I'm v1ggs", "I'm a Dev", "I'm a Gamer"];

// Optimized typewriter - faster transitions
const letterVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.03 }
    },
    exit: {
        opacity: 0,
        y: -8,
        transition: { duration: 0.03 }
    }
};

const sentenceVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.04 }
    },
    exit: {
        transition: { staggerChildren: 0.03, staggerDirection: -1 }
    }
};

function TimeDisplay() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const options = {
                timeZone: TIMEZONE,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            };
            setTime(new Intl.DateTimeFormat('en-US', options).format(now));
        };

        updateTime();
        // Update every 30 seconds instead of every second (performance)
        const interval = setInterval(updateTime, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--glass-border)] border border-[var(--glass-border)]">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-[var(--text-secondary)]">IN {time}</span>
        </div>
    );
}

// CSS-based blinking cursor (no JS animation)
function BlinkingCursor() {
    return (
        <span
            className="inline-block w-[3px] h-[1em] bg-[var(--accent-glow)] ml-1 align-middle animate-pulse"
        />
    );
}

export default function Hero() {
    const [index, setIndex] = useState(0);
    const [showCursor, setShowCursor] = useState(false);

    useEffect(() => {
        const cursorTimer = setTimeout(() => setShowCursor(true), 400);

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % TITLES.length);
        }, 3500); // Slightly longer pause between titles

        return () => {
            clearInterval(interval);
            clearTimeout(cursorTimer);
        };
    }, []);

    return (
        <BentoCard colSpan={3} rowSpan={1} className="flex flex-col justify-center min-h-[300px] relative overflow-hidden">

            {/* Time Display */}
            <div className="absolute top-6 right-6 z-20">
                <TimeDisplay />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center justify-center h-full relative z-10 px-4 md:px-6 py-4">

                {/* Avatar - CSS animations only */}
                <div className="relative shrink-0 pt-2 group">
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-violet-500/30 blur-2xl rounded-full scale-110 group-hover:scale-125 transition-transform duration-500" />

                    <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-[2rem] overflow-hidden border-4 border-[var(--glass-border)] shadow-2xl bg-[var(--glass-highlight)] z-10">
                        <img
                            src={avatarImg}
                            alt="v1ggs"
                            className="h-full w-full object-cover"
                            loading="eager"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col max-w-4xl pt-2">
                    <div className="h-20 mb-2 flex items-center">
                        <h1 className="text-5xl md:text-6xl font-black tracking-tight flex gap-3">
                            {/* Gradient Text - CSS animation */}
                            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                                Hey!
                            </span>
                            <span className="text-[var(--text-primary)] flex items-center">
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={index}
                                        variants={sentenceVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex"
                                    >
                                        {TITLES[index].split("").map((char, i) => (
                                            <motion.span key={i} variants={letterVariants} className="whitespace-pre">
                                                {char}
                                            </motion.span>
                                        ))}
                                    </motion.span>
                                </AnimatePresence>
                                {showCursor && <BlinkingCursor />}
                            </span>
                        </h1>
                    </div>

                    <p className="text-[var(--text-secondary)] text-lg md:text-xl leading-relaxed font-medium">
                        <span className="text-[var(--text-primary)] font-bold">I'm v1ggs</span>, an Electronics and Computer Engineering student who enjoys understanding how technology works, from hardware systems to the software that brings experiences to life. Alongside my interest in tech, gaming has shaped my journey and pushed me to explore how large scale games and communities are built. I enjoy <span className="text-[var(--accent-glow)] font-bold hover:underline decoration-wavy decoration-[var(--accent-glow)] transition-all cursor-pointer">blending technical thinking with creativity</span> to build meaningful experiences.
                    </p>
                </div>
            </div>
        </BentoCard>
    );
}
