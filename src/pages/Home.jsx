import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import PostsTile from '../components/PostsTile';
import Contact from '../components/Contact';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function Home({ onOpenCommand }) {
  useDocumentMeta({});

  return (
    <Layout onOpenCommand={onOpenCommand}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Hero onOpenCommand={onOpenCommand} />
        <Projects />
        <Experience />
        <PostsTile />
        <Contact />
      </motion.div>
    </Layout>
  );
}
