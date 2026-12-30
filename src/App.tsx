import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground';
import { GiftBoxScene } from './components/GiftBoxScene';
import { LettersScene } from './components/LettersScene';
import { FinalLetterScene } from './components/FinalLetterScene';

type Scene = 'gift' | 'letters' | 'final';

export function App() {
  const [scene, setScene] = useState<Scene>('gift');
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    setScene('gift');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen w-full bg-[#120408] text-[#FAF3EB] overflow-x-hidden">
      <AmbientBackground intensity={scene === 'final' ? 'warm' : 'normal'} />

      <AnimatePresence mode="wait">
        {scene === 'gift' && (
          <GiftBoxScene
            key={`gift-${replayKey}`}
            onComplete={() => setScene('letters')}
          />
        )}

        {scene === 'letters' && (
          <LettersScene
            key={`letters-${replayKey}`}
            onAllOpened={() => setScene('final')}
          />
        )}

        {scene === 'final' && (
          <FinalLetterScene
            key={`final-${replayKey}`}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
