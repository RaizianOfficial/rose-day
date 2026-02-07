
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import EntryScene from './components/EntryScene';
import HeroScene from './components/HeroScene';
import InteractiveScene from './components/InteractiveScene';
import LetterScene from './components/LetterScene';
import MemoryScene from './components/MemoryScene';
import FinalScene from './components/FinalScene';
import PetalsOverlay from './components/PetalsOverlay';
import MusicControl from './components/MusicControl';

const App: React.FC = () => {
  const [currentScene, setCurrentScene] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll logic for triggering transitions if needed
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Track scroll position to unlock scenes or trigger animations
  useEffect(() => {
    const handleScroll = () => {
      // Logic could go here for a single-page scroll experience
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNext = () => setCurrentScene(prev => prev + 1);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#050505] overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a050a] to-[#050505] opacity-50" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-900/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-pink-900/5 blur-[150px] rounded-full animate-pulse delay-1000" />
      </div>

      <PetalsOverlay />
      <MusicControl />

      <AnimatePresence mode="wait">
        {currentScene === 1 && (
          <motion.div key="scene1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: 'blur(20px)', scale: 1.1 }} transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}>
            <EntryScene onComplete={handleNext} />
          </motion.div>
        )}
        
        {currentScene === 2 && (
          <motion.div key="scene2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 1.2 }}>
            <HeroScene onComplete={handleNext} />
          </motion.div>
        )}

        {currentScene === 3 && (
          <motion.div key="scene3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 1 }}>
            <InteractiveScene onComplete={handleNext} />
          </motion.div>
        )}

        {currentScene === 4 && (
          <motion.div key="scene4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <LetterScene onComplete={handleNext} />
          </motion.div>
        )}

        {currentScene === 5 && (
          <motion.div key="scene5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <MemoryScene onComplete={handleNext} />
          </motion.div>
        )}

        {currentScene === 6 && (
          <motion.div key="scene6" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }}>
            <FinalScene />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
