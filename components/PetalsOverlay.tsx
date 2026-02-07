
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PetalsOverlay: React.FC = () => {
  const petals = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 20 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -100, x: `${petal.left}%`, rotate: 0, opacity: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [`${petal.left}%`, `${petal.left + (Math.random() * 20 - 10)}%`],
            rotate: [0, 360],
            opacity: [0, 0.6, 0.6, 0]
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear"
          }}
          className="absolute"
        >
          <div 
            className="bg-rose-600/20 blur-[1px]"
            style={{
              width: petal.size,
              height: petal.size * 1.4,
              borderRadius: '50% 0 50% 50%',
              transform: 'rotate(45deg)'
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default PetalsOverlay;
