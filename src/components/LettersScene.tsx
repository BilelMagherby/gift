import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';

const MESSAGES = [
  "Your smile makes even my ordinary days feel special.",
  "I feel happy whenever I talk to you.",
  "You have no idea how beautiful your eyes are.",
  "Talking to you is becoming my favorite part of the day.",
  "You make my world a little brighter without even trying.",
  "I hope 2027 brings you everything your heart wishes for.",
  "Sometimes, the smallest conversations become the most beautiful memories.",
  "I just wanted you to know that you are someone truly special to me.",
];

interface LettersSceneProps {
  onAllOpened: () => void;
}

export const LettersScene: React.FC<LettersSceneProps> = ({ onAllOpened }) => {
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);

  const handleOpenEnvelope = (id: number) => {
    setActiveId(id);
    if (!openedIds.includes(id)) {
      setOpenedIds((prev) => [...prev, id]);
    }
  };

  const allOpened = openedIds.length === MESSAGES.length;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 sm:px-8 py-10 sm:py-16 z-10"
    >
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-center max-w-2xl mb-10 sm:mb-14"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80 mb-3">
          {openedIds.length} of {MESSAGES.length} Letters Opened
        </p>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl font-medium text-[#FAF3EB] tracking-wide mb-3">
          Little Things I Want You To Know
        </h2>
        <p className="font-serif-luxury italic text-base sm:text-xl text-[#F3E6D8]/70">
          Tap each envelope to read a note written for you
        </p>
      </motion.div>

      {/* Envelopes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 md:gap-7 max-w-4xl w-full">
        {MESSAGES.map((_, index) => {
          const isOpened = openedIds.includes(index);
          return (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenEnvelope(index)}
              className="group relative aspect-[4/3] w-full rounded-xl cursor-pointer focus:outline-none"
            >
              {/* Envelope Body */}
              <div
                className={`relative w-full h-full rounded-xl overflow-hidden border transition-all duration-500 shadow-[0_12px_30px_rgba(0,0,0,0.6)] ${
                  isOpened
                    ? 'bg-gradient-to-br from-[#3b0c1a] to-[#1e050c] border-[#D4AF37]/50'
                    : 'bg-gradient-to-br from-[#5c1127] to-[#2e0713] border-[#D4AF37]/30 group-hover:border-[#D4AF37]/75'
                }`}
              >
                {/* Envelope Top Flap */}
                <motion.div
                  animate={isOpened ? { rotateX: 165, opacity: 0.4 } : { rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-[#6e1530] to-[#470c1d] border-b border-[#D4AF37]/25 z-10"
                />

                {/* Wax Seal */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                      isOpened
                        ? 'bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#E5C158]'
                        : 'bg-gradient-to-br from-[#9e1938] to-[#59081b] border border-[#E5C158]/70 text-[#F9E596] group-hover:scale-110'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        isOpened ? 'fill-[#E5C158]/40' : 'fill-[#F9E596]/25'
                      }`}
                    />
                  </div>
                </div>

                {/* Letter Number */}
                <span className="absolute bottom-2.5 right-3 font-serif-luxury text-xs text-[#D4AF37]/70 tracking-widest">
                  0{index + 1}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Special Final Envelope Reveal when all 8 are opened */}
      <AnimatePresence>
        {allOpened && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="mt-14 flex flex-col items-center text-center"
          >
            <p className="font-serif-luxury italic text-lg text-[#F9E596]/90 mb-4">
              You&apos;ve opened every note... there is one final letter waiting for you.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={onAllOpened}
              className="group relative px-9 py-4 rounded-full bg-gradient-to-r from-[#8B1538] via-[#A91D42] to-[#8B1538] text-[#FAF3EB] font-serif-luxury text-base sm:text-lg tracking-[0.2em] uppercase border border-[#D4AF37]/70 shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:shadow-[0_0_45px_rgba(212,175,55,0.55)] transition-all duration-300 cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#E5C158]" />
                Open The Final Letter
                <Sparkles className="w-4 h-4 text-[#E5C158]" />
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {activeId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30, rotateX: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[85dvh] overflow-y-auto rounded-2xl p-6 sm:p-12 bg-gradient-to-b from-[#FAF3EB] to-[#F0E2D0] text-[#2D0B16] shadow-[0_25px_70px_rgba(0,0,0,0.85)] border border-[#D4AF37]/60"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveId(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 p-2 rounded-full text-[#6e1530]/60 hover:text-[#6e1530] hover:bg-[#6e1530]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Subtle Decorative Rose & Heart Header */}
              <div className="flex items-center justify-center gap-3 mb-6 text-[#8B1538]/70">
                <span className="h-px w-10 bg-[#D4AF37]/50" />
                <Heart className="w-4 h-4 fill-[#8B1538]/30 text-[#8B1538]" />
                <span className="h-px w-10 bg-[#D4AF37]/50" />
              </div>

              {/* Handwritten Message */}
              <p className="font-handwriting text-2xl sm:text-4xl leading-relaxed text-center text-[#3b0a18] my-4 sm:my-6">
                &ldquo;{MESSAGES[activeId]}&rdquo;
              </p>

              {/* Footer */}
              <div className="mt-8 flex items-center justify-center text-xs uppercase tracking-[0.25em] text-[#8B1538]/60 font-serif-luxury">
                Note 0{activeId + 1}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
