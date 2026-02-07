
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const HeroScene: React.FC<Props> = ({ onComplete }) => {
  const [hasBloomed, setHasBloomed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasBloomed(true);
    }, 800);

    const nextTimer = setTimeout(() => {
      onComplete();
    }, 6500);

    return () => {
      clearTimeout(timer);
      clearTimeout(nextTimer);
    };
  }, [onComplete]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] overflow-hidden relative px-4">
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center scale-75 md:scale-100">
        {/* Glowing Aura */}
        <motion.div 
          className="absolute inset-0 bg-rose-600/20 blur-[80px] md:blur-[100px] rounded-full"
          animate={{ scale: hasBloomed ? [1, 1.3, 1.1] : 1, opacity: hasBloomed ? [0.3, 0.5, 0.3] : 0.2 }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* The Blooming Rose (CSS Petals) */}
        <div className="relative z-10 scale-125 md:scale-150">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: i * 36 }}
              animate={{ 
                scale: hasBloomed ? 1 : 0.2, 
                rotate: i * 36 + (hasBloomed ? 20 : 0),
                y: hasBloomed ? -5 : 0,
                filter: hasBloomed ? 'brightness(1.1)' : 'brightness(0.8)'
              }}
              transition={{ 
                duration: 2.5, 
                delay: i * 0.08, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="absolute origin-bottom w-12 h-20 md:w-16 md:h-24 bg-gradient-to-t from-rose-900 via-rose-600 to-pink-400 rounded-full"
              style={{
                borderRadius: '50% 50% 50% 50% / 80% 80% 20% 20%',
                boxShadow: 'inset 0 0 15px rgba(0,0,0,0.4)',
                left: 'calc(50% - 24px)',
                bottom: '50%'
              }}
            />
          ))}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: hasBloomed ? 0.7 : 0 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-rose-950 rounded-full blur-[2px]"
          />
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: hasBloomed ? 1 : 0, y: hasBloomed ? 0 : 30 }}
        transition={{ delay: 1.8, duration: 1.2 }}
        className="mt-8 md:mt-12 text-center z-20 w-full"
      >
        <h1 className="text-4xl md:text-7xl font-serif text-white mb-3 drop-shadow-2xl">
          Happy Rose Day 🌹
        </h1>
        <p className="text-rose-200/70 font-light tracking-[0.15em] md:tracking-[0.2em] uppercase text-[10px] md:text-sm px-4">
          So I turned my feelings into something permanent.
        </p>
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 0, y: 100 }}
            animate={{ 
              opacity: [0, 0.8, 0],
              y: [-50, -500],
              x: Math.sin(i) * 100
            }}
            transition={{ 
              duration: 8 + Math.random() * 4, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute bottom-0 left-1/2 w-1 h-1 bg-pink-300 rounded-full blur-[1px]"
          />
        ))}
      </div>
    </div>
  );
};

export default HeroScene;
