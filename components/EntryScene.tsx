
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onComplete: () => void;
}

const EntryScene: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 800), // Hey Shrutu
      setTimeout(() => setStep(2), 3200), // Today I wanted...
      setTimeout(() => setStep(3), 5800), // But distance...
      setTimeout(() => onComplete(), 9000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const textVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(10px)' },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { delay: i * 0.04, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    })
  };

  const SplitText = ({ text, delay = 0 }: { text: string; delay?: number }) => (
    <div className="flex flex-wrap justify-center overflow-hidden">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i + delay}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </div>
  );

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-black px-4 text-center">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="s1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, filter: 'blur(15px)' }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-6xl font-serif text-pink-100 italic"
          >
            <SplitText text="Hey Shrutu..." />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="s2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, filter: 'blur(15px)' }}
            transition={{ duration: 1 }}
            className="space-y-4 max-w-[90vw]"
          >
            <div className="text-lg md:text-3xl font-light text-rose-200 tracking-wider">
              <SplitText text="Today I wanted to bring you a rose." />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="s3"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
            transition={{ duration: 1.5 }}
            className="space-y-6 max-w-[90vw]"
          >
            <div className="text-xl md:text-4xl font-serif text-white italic">
              <SplitText text="But distance had other plans." />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1, duration: 2 }}
              className="text-[9px] md:text-sm tracking-[0.3em] uppercase text-rose-300"
            >
              Wait for it...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-10 text-[9px] tracking-widest text-zinc-700 uppercase"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        A Private Microsite
      </motion.div>
    </div>
  );
};

export default EntryScene;
