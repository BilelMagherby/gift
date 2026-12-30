import React from 'react';
import { motion } from 'framer-motion';

interface BloomingRoseProps {
  isBlooming?: boolean;
  size?: 'md' | 'lg';
  className?: string;
}

export const BloomingRose: React.FC<BloomingRoseProps> = ({
  isBlooming = true,
  size = 'lg',
  className = '',
}) => {
  const dimensions = size === 'lg' ? 'w-48 h-64 sm:w-56 sm:h-72' : 'w-36 h-48 sm:w-44 sm:h-56';

  return (
    <div className={`relative flex items-center justify-center ${dimensions} ${className}`}>
      {/* Warm golden-crimson aura behind the rose */}
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={isBlooming ? { opacity: [0.3, 0.65, 0.45], scale: [0.8, 1.15, 1] } : { opacity: 0 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="absolute top-6 w-40 h-40 rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(169,29,66,0.35) 50%, transparent 75%)',
        }}
      />

      <svg viewBox="0 0 200 260" className="w-full h-full overflow-visible drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
        <defs>
          <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1f4d2b" />
            <stop offset="50%" stopColor="#2e6f3e" />
            <stop offset="100%" stopColor="#16381f" />
          </linearGradient>

          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#357a47" />
            <stop offset="100%" stopColor="#173b20" />
          </linearGradient>

          <radialGradient id="petalOuter" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#c91d42" />
            <stop offset="65%" stopColor="#7d0b24" />
            <stop offset="100%" stopColor="#420311" />
          </radialGradient>

          <radialGradient id="petalMid" cx="45%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#e32952" />
            <stop offset="60%" stopColor="#99102e" />
            <stop offset="100%" stopColor="#540516" />
          </radialGradient>

          <radialGradient id="petalInner" cx="50%" cy="20%" r="75%">
            <stop offset="0%" stopColor="#ff476f" />
            <stop offset="55%" stopColor="#b81438" />
            <stop offset="100%" stopColor="#69071d" />
          </radialGradient>
        </defs>

        {/* Stem growing upwards */}
        <motion.path
          d="M100,250 Q96,195 100,125"
          fill="none"
          stroke="url(#stemGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isBlooming ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />

        {/* Left Leaf */}
        <motion.path
          d="M98,195 C72,190 55,172 58,158 C74,160 88,174 98,195 Z"
          fill="url(#leafGrad)"
          initial={{ scale: 0, opacity: 0 }}
          animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: 'backOut' }}
          style={{ transformOrigin: '98px 195px' }}
        />

        {/* Right Leaf */}
        <motion.path
          d="M100,170 C126,162 145,144 140,130 C124,134 110,148 100,170 Z"
          fill="url(#leafGrad)"
          initial={{ scale: 0, opacity: 0 }}
          animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: 'backOut' }}
          style={{ transformOrigin: '100px 170px' }}
        />

        {/* Calyx / Sepals */}
        <motion.path
          d="M100,128 C86,128 78,120 75,112 C86,116 95,120 100,128 Z M100,128 C114,128 122,120 125,112 C114,116 105,120 100,128 Z"
          fill="#245731"
          initial={{ scale: 0, opacity: 0 }}
          animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          style={{ transformOrigin: '100px 128px' }}
        />

        {/* Rose Head Group — Blooming petal by petal */}
        <g transform="translate(100, 92)">
          {/* Outer Back Petals */}
          <motion.path
            d="M0,32 C-42,26 -54,-14 -26,-38 C-8,-50 8,-50 26,-38 C54,-14 42,26 0,32 Z"
            fill="url(#petalOuter)"
            initial={{ scale: 0.1, opacity: 0 }}
            animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 1.0, delay: 1.1, ease: 'easeOut' }}
          />

          {/* Outer Left Petal */}
          <motion.path
            d="M-6,30 C-48,22 -52,-22 -20,-34 C-4,-38 4,-12 -6,30 Z"
            fill="url(#petalOuter)"
            initial={{ scale: 0.1, rotate: 20, opacity: 0 }}
            animate={isBlooming ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 1.0, delay: 1.35, ease: 'easeOut' }}
          />

          {/* Outer Right Petal */}
          <motion.path
            d="M6,30 C48,22 52,-22 20,-34 C4,-38 -4,-12 6,30 Z"
            fill="url(#petalOuter)"
            initial={{ scale: 0.1, rotate: -20, opacity: 0 }}
            animate={isBlooming ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 1.0, delay: 1.55, ease: 'easeOut' }}
          />

          {/* Mid Left Petal */}
          <motion.path
            d="M-2,24 C-34,18 -36,-18 -10,-28 C4,-32 10,-6 -2,24 Z"
            fill="url(#petalMid)"
            initial={{ scale: 0.1, rotate: 15, opacity: 0 }}
            animate={isBlooming ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 0.9, delay: 1.8, ease: 'easeOut' }}
          />

          {/* Mid Right Petal */}
          <motion.path
            d="M2,24 C34,18 36,-18 10,-28 C-4,-32 -10,-6 2,24 Z"
            fill="url(#petalMid)"
            initial={{ scale: 0.1, rotate: -15, opacity: 0 }}
            animate={isBlooming ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 0.9, delay: 2.0, ease: 'easeOut' }}
          />

          {/* Inner Cupped Petals */}
          <motion.path
            d="M0,18 C-24,14 -24,-16 0,-24 C24,-16 24,14 0,18 Z"
            fill="url(#petalInner)"
            initial={{ scale: 0.1, opacity: 0 }}
            animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0.1, opacity: 0 }}
            transition={{ duration: 0.8, delay: 2.25, ease: 'easeOut' }}
          />

          {/* Center Swirl */}
          <motion.path
            d="M0,8 C-12,6 -12,-10 0,-14 C10,-10 10,4 0,8 Z M-3,-4 C-1,-8 4,-6 3,-2"
            fill="#800923"
            stroke="#ff6b8b"
            strokeWidth="0.8"
            strokeOpacity="0.45"
            initial={{ scale: 0, opacity: 0 }}
            animate={isBlooming ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.7, delay: 2.45, ease: 'easeOut' }}
          />
        </g>
      </svg>
    </div>
  );
};
