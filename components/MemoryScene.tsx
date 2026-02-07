
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const CARDS = [
  { title: "Our First Laugh", text: "That moment when everything felt right.", color: "from-rose-500/20 to-transparent" },
  { title: "A Silent Promise", text: "To always be there, even from afar.", color: "from-pink-500/20 to-transparent" },
  { title: "Warmth", text: "Your smile that outshines every garden.", color: "from-amber-500/10 to-transparent" }
];

interface Props {
  onComplete: () => void;
}

const MemoryScene: React.FC<Props> = ({ onComplete }) => {
  useEffect(() => {
    // Auto-advance after 10 seconds to ensure mobile users reach the end 
    // even if the button is below the fold.
    const timer = setTimeout(() => {
      onComplete();
    }, 10000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] px-6 py-20 relative overflow-y-auto">
      <div className="mb-12 md:mb-16 text-center shrink-0">
        <motion.h3 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-serif text-white mb-4"
        >
          Glow of Memories
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          className="text-rose-200/50 uppercase tracking-widest text-[10px] md:text-xs"
        >
          {window.innerWidth < 768 ? "Gently scrolling through our story..." : "Hover to reveal the light"}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl w-full mb-12">
        {CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.4, duration: 0.8 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`relative group p-6 md:p-8 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-md overflow-hidden transition-all hover:border-pink-500/30`}
          >
            {/* On mobile, show a slight hint of color by default since hover isn't natural */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-20 md:opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            <div className="relative z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-rose-500/20 transition-colors">
                <div className="w-2 h-2 bg-rose-400 rounded-full animate-ping" />
              </div>
              <h4 className="text-lg md:text-xl font-serif text-white mb-2 md:mb-3">{card.title}</h4>
              <p className="text-zinc-400 font-light text-sm md:text-base leading-relaxed">{card.text}</p>
            </div>
            
            <div className="absolute -bottom-4 -right-4 w-20 h-20 md:w-24 md:h-24 bg-rose-600/10 blur-[30px] md:blur-[40px] rounded-full group-hover:bg-rose-500/30 transition-all" />
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={onComplete}
        className="group flex flex-col items-center gap-3 mt-4"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 group-hover:text-rose-300 transition-colors">
          Continuing to the end...
        </span>
        <div className="relative w-32 h-0.5 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 7.5, ease: "linear", delay: 2.5 }}
            className="h-full bg-rose-500"
          />
        </div>
      </motion.button>
    </div>
  );
};

export default MemoryScene;
