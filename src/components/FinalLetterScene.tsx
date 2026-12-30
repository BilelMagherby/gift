import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Heart } from 'lucide-react';
import { BloomingRose } from './BloomingRose';
import { FloatingPetals } from './FloatingPetals';

interface FinalLetterSceneProps {
  onReplay: () => void;
}

export const FinalLetterScene: React.FC<FinalLetterSceneProps> = ({ onReplay }) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-16 z-10 overflow-hidden"
    >
      {/* Continuous gentle floating rose petals */}
      <FloatingPetals count={18} />

      <div className="relative max-w-2xl w-full flex flex-col items-center text-center">
        {/* Fully Bloomed Red Rose */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="-mb-6"
        >
          <BloomingRose isBlooming={true} size="md" />
        </motion.div>

        {/* Luxury Parchment / Dark Velvet Final Letter */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
          className="relative w-full rounded-3xl p-6 sm:p-12 bg-gradient-to-b from-[#2a0712]/90 to-[#160309]/95 backdrop-blur-md border border-[#D4AF37]/45 shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
            <Heart className="w-4 h-4 text-[#E5C158] fill-[#E5C158]/30" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-semibold gold-text-gradient tracking-wide mb-6 sm:mb-8">
            Happy New Year 2027
          </h1>

          <div className="space-y-4 sm:space-y-6 font-serif-luxury text-lg sm:text-2xl text-[#FAF3EB]/90 leading-relaxed">
            <p>
              May this year bring you endless happiness, beautiful moments, and countless reasons to smile.
            </p>
            <p className="italic text-[#F3E6D8]">
              And if there&apos;s one thing I wish for this new year, it&apos;s to keep making you smile.
            </p>
          </div>

          <p className="mt-8 sm:mt-10 font-handwriting text-2xl sm:text-4xl text-[#E5C158]">
            With a little love, just for you.
          </p>
        </motion.div>

        {/* Replay Experience Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onReplay}
          className="mt-10 inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/5 hover:bg-white/10 text-[#F3E6D8]/80 hover:text-[#FAF3EB] font-serif-luxury text-sm sm:text-base tracking-[0.2em] uppercase border border-[#D4AF37]/30 transition-all duration-300 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
          Replay Experience
        </motion.button>
      </div>
    </motion.section>
  );
};
