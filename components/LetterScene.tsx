
import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const LetterScene: React.FC<Props> = ({ onComplete }) => {
  const containerRef = useRef(null);
  const [displayText, setDisplayText] = useState("");
  const fullText = "I may not be beside you today, \nbut my heart reached you before the roses did.";
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, currentIdx));
      currentIdx++;
      if (currentIdx > fullText.length) {
        clearInterval(interval);
        setTimeout(onComplete, 4500);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div ref={containerRef} className="h-screen w-full flex flex-col items-center justify-center bg-[#050505] relative overflow-hidden px-6 md:px-8">
      {/* Background Parallax Elements */}
      <motion.div style={{ y: y1 }} className="absolute top-1/4 left-5 md:left-10 w-24 h-24 md:w-32 md:h-32 rounded-full bg-rose-900/10 blur-[40px] md:blur-[50px] pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-5 md:right-10 w-48 h-48 md:w-64 md:h-64 rounded-full bg-pink-900/5 blur-[60px] md:blur-[80px] pointer-events-none" />

      <div className="max-w-2xl w-full relative z-10 text-center md:text-left">
        <div className="mb-4 md:mb-6 opacity-40">
          <p className="text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase text-rose-300">Heart to Heart</p>
        </div>
        
        <div className="min-h-[140px] md:min-h-[160px]">
          <h2 className="text-2xl md:text-5xl font-serif text-white leading-relaxed whitespace-pre-line italic">
            {displayText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-0.5 md:w-1 h-6 md:h-8 bg-rose-500 ml-1 translate-y-1"
            />
          </h2>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 3, duration: 2 }}
          className="mt-10 md:mt-12 text-xs text-zinc-500 font-light italic"
        >
          Almost there...
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-zinc-900">
        <motion.div 
          className="h-full bg-rose-600/60"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 9, ease: "linear" }}
        />
      </div>
    </div>
  );
};

export default LetterScene;
