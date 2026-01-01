import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import PostsTile from '../components/PostsTile';
import Contact from '../components/Contact';
import { BentoGrid } from '../components/BentoGrid';
import { motion } from 'framer-motion';

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.5, ease: "easeInOut" }
};

export default function Home() {
    return (
        <Layout>
            <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
            >
                <BentoGrid>
                    {/* Row 1: Unified Hero (3) */}
                    <Hero />

                    {/* Row 2: Experience (2) + Posts (1) */}
                    <Experience />
                    <PostsTile />

                    {/* Row 3: Contact (3) */}
                    <Contact />

                </BentoGrid>
            </motion.div>
        </Layout>
    );
}
