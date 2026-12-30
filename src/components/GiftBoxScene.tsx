import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BloomingRose } from './BloomingRose';
import { FloatingPetals } from './FloatingPetals';
import { translations, type Language } from '../i18n/translations';

interface GiftBoxSceneProps {
  lang: Language;
  onComplete: () => void;
}

export const GiftBoxScene: React.FC<GiftBoxSceneProps> = ({ lang, onComplete }) => {
  const t = translations[lang].gift;
  const [stage, setStage] = useState<'idle' | 'untying' | 'opening' | 'bloomed'>('idle');

  useEffect(() => {
    if (stage === 'untying') {
      const t1 = setTimeout(() => setStage('opening'), 900);
      return () => clearTimeout(t1);
    }
    if (stage === 'opening') {
      const t2 = setTimeout(() => setStage('bloomed'), 2600);
      return () => clearTimeout(t2);
    }
  }, [stage]);

  const handleOpen = () => {
    if (stage === 'idle') {
      setStage('untying');
    }
  };

  const isOpened = stage === 'opening' || stage === 'bloomed';

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 overflow-hidden z-10"
    >
      {/* Burst of rose petals when the box opens */}
      {isOpened && <FloatingPetals count={20} burst />}

      {/* Header Text (fades out gracefully when box opens) */}
      <AnimatePresence>
        {stage === 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.6 } }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="text-center mb-4 sm:mb-8 max-w-xl px-2"
          >
            <p className="text-[11px] sm:text-sm uppercase tracking-[0.35em] text-[#D4AF37]/80 mb-3 sm:mb-4 font-light">
              {t.newYear}
            </p>
            <h1 className="font-serif-luxury text-2xl sm:text-5xl md:text-6xl font-medium tracking-wide text-[#FAF3EB] leading-tight mb-3 sm:mb-4">
              {t.title}
            </h1>
            <p className="font-serif-luxury italic text-base sm:text-2xl text-[#F3E6D8]/75">
              {t.subtitle}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Camera Container */}
      <motion.div
        animate={
          isOpened
            ? { scale: 1.06, y: 24 }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-14 sm:mt-16 flex flex-col items-center justify-center perspective-1000"
      >
        {/* Warm Golden Glow from inside the box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={
            isOpened
              ? { opacity: [0, 0.95, 0.75], scale: [0.5, 1.4, 1.2] }
              : { opacity: 0 }
          }
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="absolute -top-16 w-72 h-72 rounded-full blur-3xl pointer-events-none z-0"
          style={{
            background:
              'radial-gradient(circle, rgba(255,223,128,0.65) 0%, rgba(212,175,55,0.3) 45%, transparent 75%)',
          }}
        />

        {/* Blooming Rose growing from the center of the box */}
        <div className={`relative z-10 pointer-events-none ${isOpened ? '-mb-20 sm:-mb-24' : ''}`}>
          <AnimatePresence>
            {isOpened && (
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.7 }}
                animate={{ opacity: 1, y: -18, scale: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              >
                <BloomingRose isBlooming={isOpened} size="lg" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3D Velvet Gift Box */}
        <motion.div
          onClick={handleOpen}
          whileHover={stage === 'idle' ? { scale: 1.03, y: -4 } : {}}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          className={`relative w-44 h-36 sm:w-64 sm:h-48 preserve-3d ${
            stage === 'idle' ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* Box Lid */}
          <motion.div
            animate={
              isOpened
                ? {
                    y: -75,
                    x: -24,
                    rotateX: 48,
                    rotateZ: -14,
                    opacity: 0.25,
                  }
                : {
                    y: 0,
                    x: 0,
                    rotateX: 0,
                    rotateZ: 0,
                    opacity: 1,
                  }
            }
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -top-6 -left-2.5 w-[calc(100%+20px)] h-12 sm:h-14 rounded-t-lg velvet-lid z-30 border-b border-[#D4AF37]/30"
          >
            {/* Horizontal Gold Ribbon on Lid */}
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 gold-ribbon" />

            {/* Champagne Gold Bow */}
            <motion.div
              animate={
                stage === 'untying' || isOpened
                  ? { scale: 1.25, opacity: 0, y: -18 }
                  : { scale: 1, opacity: 1, y: 0 }
              }
              transition={{ duration: 0.75, ease: 'easeInOut' }}
              className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center justify-center"
            >
              {/* Left Bow Loop */}
              <div className="w-10 h-7 sm:w-12 sm:h-8 rounded-full border-4 border-[#E5C158] bg-gradient-to-br from-[#F9E596] to-[#AA821E] -rotate-12 -mr-2 shadow-lg" />
              {/* Center Knot */}
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#FFF0B8] to-[#B88F22] z-10 shadow-md border border-[#FFF5D1]/50" />
              {/* Right Bow Loop */}
              <div className="w-10 h-7 sm:w-12 sm:h-8 rounded-full border-4 border-[#E5C158] bg-gradient-to-bl from-[#F9E596] to-[#AA821E] rotate-12 -ml-2 shadow-lg" />
            </motion.div>
          </motion.div>

          {/* Box Base */}
          <div className="relative w-full h-full rounded-b-xl velvet-surface z-20 overflow-hidden border border-white/5">
            {/* Vertical Gold Ribbon on Base */}
            <motion.div
              animate={
                stage === 'untying' || isOpened
                  ? { opacity: 0.45 }
                  : { opacity: 1 }
              }
              transition={{ duration: 0.8 }}
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 gold-ribbon"
            />
            {/* Subtle Velvet Rim Shadow */}
            <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-b from-black/50 to-transparent" />
          </div>

          {/* Floor Shadow */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[115%] h-8 rounded-full bg-black/70 blur-xl -z-10" />
        </motion.div>
      </motion.div>

      {/* Action Button */}
      <div className="mt-10 sm:mt-16 h-16 flex items-center justify-center z-30">
        <AnimatePresence mode="wait">
          {stage === 'idle' && (
            <motion.button
              key="open-btn"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.35 } }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleOpen}
              className="group relative px-8 py-3.5 sm:px-10 sm:py-4 rounded-full bg-gradient-to-r from-[#8B1538] via-[#A91D42] to-[#8B1538] text-[#FAF3EB] font-serif-luxury text-base sm:text-lg tracking-[0.22em] uppercase border border-[#D4AF37]/60 shadow-[0_0_25px_rgba(212,175,55,0.25)] hover:shadow-[0_0_35px_rgba(212,175,55,0.45)] transition-all duration-300 cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#E5C158] group-hover:rotate-12 transition-transform" />
                {t.openBtn}
                <Sparkles className="w-4 h-4 text-[#E5C158] group-hover:-rotate-12 transition-transform" />
              </span>
            </motion.button>
          )}

          {stage === 'bloomed' && (
            <motion.button
              key="continue-btn"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onComplete}
              className="px-8 py-3.5 rounded-full bg-[#1E070E]/80 backdrop-blur-md text-[#F9E596] font-serif-luxury text-base sm:text-lg tracking-[0.2em] uppercase border border-[#D4AF37]/50 shadow-[0_0_25px_rgba(212,175,55,0.2)] hover:bg-[#2D0B16] transition-all duration-300 cursor-pointer"
            >
              {t.readLettersBtn}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
