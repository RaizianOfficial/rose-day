
import React from 'react';
import { motion } from 'framer-motion';

const FinalScene: React.FC = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-t from-[#1a050a] to-[#050505] relative overflow-hidden px-6 md:px-8">
      {/* Background Glow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 4 }}
        className="absolute inset-0 bg-[#FFB7C5]/5 mix-blend-overlay" 
      />

      <div className="text-center z-10 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="mb-6 md:mb-8"
        >
          <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-rose-500 to-transparent mx-auto mb-8 md:mb-12" />
          <h2 className="text-2xl md:text-7xl font-serif text-white italic drop-shadow-lg leading-tight px-2">
            "Every day is Rose Day <br /> when I'm with you."
          </h2>
          <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-rose-500 to-transparent mx-auto mt-8 md:mt-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="space-y-2 md:space-y-4"
        >
          <p className="text-rose-200/50 uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-sm">Forever Yours,</p>
          <h3 className="text-4xl md:text-6xl font-serif text-pink-200">Sunny 💖</h3>
        </motion.div>
      </div>

      {/* Floating Petals Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              top: -100, 
              left: `${Math.random() * 100}%`,
              rotate: Math.random() * 360,
              opacity: 0
            }}
            animate={{ 
              top: '120%',
              left: `${(Math.random() * 100) + (Math.sin(i) * 5)}%`,
              rotate: Math.random() * 720,
              opacity: [0, 0.8, 0.8, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "linear"
            }}
            className="absolute"
          >
            <div 
              className="w-4 h-6 md:w-6 md:h-8 bg-rose-600/30 rounded-full" 
              style={{
                borderRadius: '50% 50% 50% 50% / 80% 80% 20% 20%',
                transform: `scale(${0.4 + Math.random() * 0.8})`,
                boxShadow: '0 0 15px rgba(255, 0, 80, 0.15)'
              }}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 6, duration: 2 }}
        className="absolute bottom-6 md:bottom-8 text-[8px] md:text-[10px] tracking-[0.6em] md:tracking-[0.8em] text-white uppercase"
      >
        Rose Day MMXXIV
      </motion.div>
    </div>
  );
};

export default FinalScene;
