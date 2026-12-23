import { useEffect, useState } from 'react';
import CardPreviewModal from './components/CardPreviewModal';
import CelebrationSection from './components/CelebrationSection';
import CountdownBand from './components/CountdownBand';
import CoverOverlay from './components/CoverOverlay';
import DuaSection from './components/DuaSection';
import FallingPetals from './components/FallingPetals';
import FamiliesSection from './components/FamiliesSection';
import FooterSection from './components/FooterSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import VerseAndDate from './components/VerseAndDate';
import WishesSection from './components/WishesSection';
import { WEDDING } from './data/wedding';
import { type MusicPlayerState, weddingMusic } from './utils/musicPlayer';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [opened, setOpened] = useState<boolean>(shouldAutostart);
  const [musicState, setMusicState] = useState<MusicPlayerState>({
    playing: false,
    muted: true,
    source: 'youtube',
    youtubeReady: false,
  });
  const [cardPreviewOpen, setCardPreviewOpen] = useState<boolean>(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  useEffect(() => {
    const unsubscribe = weddingMusic.subscribe(setMusicState);
    weddingMusic.mount('wedding-yt-player', WEDDING.song.youtubeVideoId);
    return () => {
      unsubscribe();
      weddingMusic.destroy();
    };
  }, []);

  const handleOpenInvitation = () => {
    setOpened(true);
    weddingMusic.play();
  };

  const handleToggleMute = () => {
    weddingMusic.toggleMute();
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f2f8fd] text-[#1e2f4a]">
      {/* Hidden YouTube IFrame API container for "Sajni" (Laapataa Ladies) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 h-px w-px overflow-hidden opacity-0"
      >
        <div id="wedding-yt-player" />
      </div>

      <FallingPetals />
      <CoverOverlay open={opened} onOpen={handleOpenInvitation} />
      <Navbar />

      <main>
        <HeroSection
          muted={musicState.muted}
          playing={musicState.playing}
          audioSource={musicState.source}
          onToggleMute={handleToggleMute}
        />
        <VerseAndDate />
        <CountdownBand />
        <CelebrationSection />
        <FamiliesSection />
        <DuaSection />
        <WishesSection />
      </main>

      <FooterSection onOpenCardPreview={() => setCardPreviewOpen(true)} />
      <CardPreviewModal
        open={cardPreviewOpen}
        onClose={() => setCardPreviewOpen(false)}
      />
    </div>
  );
}
