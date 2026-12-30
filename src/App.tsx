import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Languages } from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { GiftBoxScene } from './components/GiftBoxScene';
import { LettersScene } from './components/LettersScene';
import { FinalLetterScene } from './components/FinalLetterScene';
import type { Language } from './i18n/translations';

type Scene = 'gift' | 'letters' | 'final';

export function App() {
  const [scene, setScene] = useState<Scene>('gift');
  const [lang, setLang] = useState<Language>('en');
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    setScene('gift');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="relative min-h-[100dvh] w-full bg-[#120408] text-[#FAF3EB] overflow-x-hidden"
    >
      <AmbientBackground intensity={scene === 'final' ? 'warm' : 'normal'} />

      {/* Language Toggle Button */}
      <button
        onClick={toggleLanguage}
        aria-label="Toggle language"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E070E]/80 backdrop-blur-md border border-[#D4AF37]/40 text-[#F9E596] text-xs sm:text-sm font-serif-luxury tracking-wider hover:bg-[#2D0B16] hover:border-[#D4AF37]/75 transition-all duration-300 shadow-lg cursor-pointer"
      >
        <Languages className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
        <span>{lang === 'en' ? 'العربية' : 'English'}</span>
      </button>

      <AnimatePresence mode="wait">
        {scene === 'gift' && (
          <GiftBoxScene
            key={`gift-${replayKey}`}
            lang={lang}
            onComplete={() => setScene('letters')}
          />
        )}

        {scene === 'letters' && (
          <LettersScene
            key={`letters-${replayKey}`}
            lang={lang}
            onAllOpened={() => setScene('final')}
          />
        )}

        {scene === 'final' && (
          <FinalLetterScene
            key={`final-${replayKey}`}
            lang={lang}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
