import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IngestView } from './components/views/IngestView';
import { LoadingScreen } from './components/views/LoadingScreen';
import { DashboardView } from './components/views/DashboardView';

import { LandingPage } from './components/views/LandingPage';

type ViewState = 'landing' | 'ingest' | 'loading' | 'dashboard';

function App() {
  const [view, setView] = useState<ViewState>('landing');

  const handleGetStarted = () => {
    setView('ingest');
  };

  const handleStartEvaluation = () => {
    setView('loading');
  };

  const handleLoadingComplete = () => {
    setView('dashboard');
  };

  return (
    <div className="dark font-sans text-foreground bg-background min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="h-screen w-screen overflow-hidden"
          >
            <LandingPage onGetStarted={handleGetStarted} />
          </motion.div>
        )}

        {view === 'ingest' && (
          <motion.div
            key="ingest"
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="h-screen w-screen overflow-hidden"
          >
            <IngestView onStartEvaluation={handleStartEvaluation} />
          </motion.div>
        )}

        {view === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-50"
          >
            <LoadingScreen onComplete={handleLoadingComplete} />
          </motion.div>
        )}

        {view === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <DashboardView />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
