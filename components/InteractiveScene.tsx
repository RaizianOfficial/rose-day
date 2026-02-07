
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOVE_LINES = [
  "Every petal carries how much I miss you ❤️",
  "You're the bloom in my every thought 🌸",
  "Distance can't wither what we have 🌹",
  "My heart reaches you before the sun does ✨",
  "You're my forever Valentine 💖",
  "Sending you 1000 digital hugs today 🤗",
  "I'm counting days until I see you again ⏳"
];

interface Props {
  onComplete: () => void;
}

const InteractiveScene: React.FC<Props> = ({ onComplete }) => {
  const [clickCount, setClickCount] = useState(0);
  const [currentLine, setCurrentLine] = useState(LOVE_LINES[0]);
  const [showMessage, setShowMessage] = useState(false);

  const handleClick = () => {
    const nextLine = LOVE_LINES[(clickCount + 1) % LOVE_LINES.length];
    setCurrentLine(nextLine);
    setClickCount(prev => prev + 1);
    setShowMessage(true);
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-black/40 px-6 relative overflow-hidden">
      <div className="absolute top-10 md:top-12 text-center opacity-70 w-full px-4">
        <p className="text-[10px] tracking-[0.3em] text-pink-300 uppercase mb-2">Interactive Moment</p>
        <p className="text-lg md:text-2xl font-serif text-white italic">Tap the rose to feel the love</p>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className="relative group outline-none z-20 mt-[-20px] md:mt-0"
      >
        <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center relative">
           {/* Glow Layer */}
          <motion.div 
            className="absolute inset-0 bg-rose-600/20 blur-[50px] md:blur-[80px] rounded-full"
            animate={{ 
              scale: [1, 1.25, 1],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Detailed SVG Rose */}
          <motion.svg 
            viewBox="0 0 200 200" 
            className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_20px_rgba(255,50,100,0.4)]"
            animate={{ 
              scale: 1 + (Math.min(clickCount, 10) * 0.02),
              rotate: [0, 2, 0, -2, 0]
            }}
            transition={{ rotate: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
          >
            <defs>
              <radialGradient id="roseGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff4d6d" />
                <stop offset="70%" stopColor="#c9184a" />
                <stop offset="100%" stopColor="#590d22" />
              </radialGradient>
              <linearGradient id="stemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2d6a4f" />
                <stop offset="100%" stopColor="#081c15" />
              </linearGradient>
            </defs>

            {/* Stem & Leaves */}
            <path d="M100 180 Q100 140 100 100" stroke="url(#stemGrad)" strokeWidth="4" fill="none" />
            <motion.path 
              d="M100 150 Q120 140 140 150 Q120 160 100 150" 
              fill="#2d6a4f" 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            />
            <motion.path 
              d="M100 130 Q80 120 60 130 Q80 140 100 130" 
              fill="#2d6a4f" 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7 }}
            />

            {/* Petal Layers - Outer */}
            <motion.path d="M100 100 C70 100 60 70 80 50 C100 30 130 50 120 80 C115 95 105 100 100 100" fill="url(#roseGrad)" initial={{ scale: 0.8 }} animate={{ scale: 1 }} />
            <motion.path d="M100 100 C130 100 140 70 120 50 C100 30 70 50 80 80 C85 95 95 100 100 100" fill="url(#roseGrad)" initial={{ scale: 0.8 }} animate={{ scale: 1 }} />
            
            {/* Petal Layers - Inner */}
            <motion.circle 
              cx="100" cy="70" r="25" 
              fill="#ff758f" 
              animate={{ r: [22, 26, 22] }} 
              transition={{ repeat: Infinity, duration: 2.5 }} 
            />
            <path d="M100 85 C90 85 85 75 85 70 C85 60 100 55 100 55 C100 55 115 60 115 70 C115 75 110 85 100 85" fill="#a4133c" opacity="0.8" />
          </motion.svg>
        </div>
      </motion.button>

      <div className="h-40 md:h-32 mt-6 md:mt-8 flex flex-col items-center w-full max-w-md">
        <AnimatePresence mode="wait">
          {showMessage && (
            <motion.div
              key={clickCount}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-center px-4"
            >
              <p className="text-xl md:text-3xl font-serif text-rose-100 italic drop-shadow-lg leading-snug">
                "{currentLine}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {clickCount > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onComplete}
            className="mt-8 md:mt-10 px-8 py-3 bg-white/10 border border-white/20 hover:bg-white/20 rounded-full text-[10px] md:text-xs tracking-[0.2em] uppercase text-white transition-all backdrop-blur-md active:scale-95"
          >
            A Secret for you →
          </motion.button>
        )}
      </div>

      {/* Counter Bubble */}
      <motion.div 
        className="absolute bottom-8 right-8 md:bottom-12 md:right-12 w-10 h-10 md:w-12 md:h-12 rounded-full border border-pink-500/30 flex items-center justify-center text-pink-200 font-mono text-xs md:text-sm"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        {clickCount}
      </motion.div>
    </div>
  );
};

export default InteractiveScene;
