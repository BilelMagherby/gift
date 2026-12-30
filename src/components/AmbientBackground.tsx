import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const AmbientBackground: React.FC<{ intensity?: 'normal' | 'warm' }> = ({
  intensity = 'normal',
}) => {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      x: (i * 37) % 100,
      y: (i * 53) % 100,
      size: (i % 3) + 1.5,
      duration: 8 + (i % 7) * 2,
      delay: (i % 5) * 1.2,
      opacity: 0.25 + (i % 4) * 0.15,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep Romantic Burgundy Gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background:
            intensity === 'warm'
              ? 'radial-gradient(circle at 50% 45%, #3d0c1b 0%, #1d050c 55%, #0d0205 100%)'
              : 'radial-gradient(circle at 50% 50%, #2d0914 0%, #160409 60%, #0a0104 100%)',
        }}
      />

      {/* Subtle Ambient Bokeh Glows */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.18, 0.28, 0.18],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.22) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(169,29,66,0.25) 0%, transparent 70%)' }}
      />

      {/* Floating Golden Dust Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            x: `${p.x}vw`,
            y: `${p.y}vh`,
            opacity: 0,
          }}
          animate={{
            y: [`${p.y}vh`, `${p.y - 18}vh`, `${p.y}vh`],
            x: [`${p.x}vw`, `${p.x + (p.id % 2 === 0 ? 3 : -3)}vw`, `${p.x}vw`],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#F3D97E]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: '0 0 8px rgba(212, 175, 55, 0.8)',
          }}
        />
      ))}

      {/* Soft Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 45%, rgba(8, 1, 3, 0.75) 100%)',
        }}
      />
    </div>
  );
};
