import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';

import Home from './pages/Home';
import NotFound from './pages/NotFound';
import CommandPalette from './components/CommandPalette';
import { ThemeProvider } from './context/ThemeContext';

const AllPosts = lazy(() => import('./pages/AllPosts'));
const PostView = lazy(() => import('./pages/PostView'));

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-muted)] font-mono text-xs">
      Loading view…
    </div>
  );
}

function AppRoutes({ onOpenCommand }) {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onOpenCommand={onOpenCommand} />} />
          <Route path="/posts" element={<AllPosts onOpenCommand={onOpenCommand} />} />
          <Route path="/posts/:slug" element={<PostView onOpenCommand={onOpenCommand} />} />
          <Route path="*" element={<NotFound onOpenCommand={onOpenCommand} />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function AppShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <AppRoutes onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Router>
          <AppShell />
        </Router>
      </ThemeProvider>
    </MotionConfig>
  );
}
