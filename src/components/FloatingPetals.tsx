import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface FloatingPetalsProps {
  count?: number;
  burst?: boolean;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 16,
  burst = false,
}) => {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      startX: burst ? 50 + ((i % 7) - 3) * 4 : (i * 19) % 100,
      endX: burst ? 50 + ((i % 9) - 4) * 14 : ((i * 19) % 100) + ((i % 2 === 0 ? 1 : -1) * 10),
      startY: burst ? 55 : -10,
      endY: burst ? -15 - (i % 4) * 15 : 110,
      rotate: (i * 45) % 360,
      scale: 0.6 + (i % 4) * 0.2,
      duration: burst ? 4 + (i % 3) * 1.2 : 9 + (i % 5) * 2,
      delay: burst ? (i % 5) * 0.15 : (i % 6) * 1.3,
    }));
  }, [count, burst]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            left: `${petal.startX}%`,
            top: `${petal.startY}%`,
            opacity: 0,
            scale: petal.scale * 0.5,
            rotate: petal.rotate,
          }}
          animate={{
            left: `${petal.endX}%`,
            top: `${petal.endY}%`,
            opacity: [0, 0.9, 0.85, 0],
            scale: [petal.scale * 0.5, petal.scale, petal.scale * 0.9],
            rotate: [petal.rotate, petal.rotate + 180, petal.rotate + 320],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: burst ? 0 : Infinity,
            ease: 'easeOut',
          }}
          className="absolute w-6 h-6 sm:w-8 sm:h-8"
        >
          <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]">
            <defs>
              <radialGradient id={`petalGrad-${petal.id}`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#d9264e" />
                <stop offset="60%" stopColor="#8b112c" />
                <stop offset="100%" stopColor="#4a0615" />
              </radialGradient>
            </defs>
            <path
              d="M20,4 C28,4 36,12 34,24 C32,33 24,37 20,37 C16,37 8,33 6,24 C4,12 12,4 20,4 Z"
              fill={`url(#petalGrad-${petal.id})`}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
