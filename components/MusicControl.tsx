
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MusicControl: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // In a real app, you'd initialize an Audio object here. 
  // For this demo, it's a visual state toggle.

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
      onClick={() => setIsPlaying(!isPlaying)}
      className="fixed top-8 right-8 z-50 flex items-center gap-3 group"
    >
      <div className="flex gap-1 h-4 items-center">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: isPlaying ? [4, 16, 8, 12, 4] : 4 
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 1 + (i * 0.2),
              ease: "easeInOut"
            }}
            className="w-0.5 bg-rose-400 rounded-full"
          />
        ))}
      </div>
      <span className="text-[10px] tracking-widest text-rose-300 uppercase opacity-0 group-hover:opacity-100 transition-opacity">
        {isPlaying ? 'Mute Atmosphere' : 'Play Atmosphere'}
      </span>
    </motion.button>
  );
};

export default MusicControl;
