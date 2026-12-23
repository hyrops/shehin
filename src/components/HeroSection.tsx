import { type PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import { ChevronDown, Music, Volume2, VolumeX } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import type { AudioSourceType } from '../utils/musicPlayer';
import RomanticBackdrop from './RomanticBackdrop';
import RomanticCoupleScene from './RomanticCoupleScene';

interface HeroSectionProps {
  muted: boolean;
  playing: boolean;
  audioSource: AudioSourceType;
  onToggleMute: () => void;
}

export default function HeroSection({
  muted,
  playing,
  audioSource,
  onToggleMute,
}: HeroSectionProps) {
  const isAudible = playing && !muted;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      setParallax({ x: nx, y: ny });
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-svh w-full flex-col items-center justify-between overflow-hidden bg-[#f2f8fd] pt-10 pb-6 sm:pt-12 sm:pb-8"
    >
      {/* Living atmospheric backdrop with gentle pointer parallax */}
      <RomanticBackdrop parallax={parallax} showBottomMist />

      {/* Top Bismillah */}
      <p
        aria-hidden="true"
        className="relative z-10 font-arabic text-2xl text-[#b89552] sm:text-3xl"
        style={{ textShadow: '0 1px 14px rgba(255,255,255,0.95)' }}
      >
        {WEDDING.bismillahSymbol}
      </p>

      {/* Center focal anchor: Choreographed Bride & Groom */}
      <div
        className="relative z-10 my-auto flex w-full items-center justify-center px-3"
        style={{
          transform: `translate3d(${parallax.x * 6}px, ${parallax.y * 4}px, 0)`,
          transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <RomanticCoupleScene />
      </div>

      {/* Shimmering couple names, date, Nikah & venue summary, and Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div style={{ textShadow: '0 1px 18px rgba(242,248,253,0.96)' }}>
          <h1 className="font-display text-3xl font-normal tracking-[0.2em] uppercase sm:text-4xl md:text-5xl">
            <span className="text-gold-shimmer">{WEDDING.groomShort}</span>{' '}
            <span className="mx-1 font-serif text-2xl italic tracking-normal text-[#b89552] normal-case sm:text-3xl md:text-4xl">
              with
            </span>{' '}
            <span className="text-gold-shimmer">{WEDDING.brideShort}</span>
          </h1>
          <p className="mt-1.5 font-serif text-base italic tracking-[0.06em] text-[#3a5273] sm:text-lg">
            {WEDDING.displayDate}
          </p>
          <p className="mt-1 font-display text-[9px] tracking-[0.24em] text-[#546c88] uppercase sm:text-[10px]">
            Nikah · {WEDDING.nikkahTimeFull} · {WEDDING.venueName}, {WEDDING.venueShortCity}
          </p>
        </div>

        <a
          href="#verse"
          aria-label="Scroll to the invitation"
          className="no-print mt-4 flex flex-col items-center gap-1.5 text-[#546c88] transition-colors hover:text-[#1e2f4a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89552]"
        >
          <span className="font-display text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <span className="animate-gentle-bob flex h-9 w-9 items-center justify-center rounded-full border border-[#b89552]/55 bg-white/80 backdrop-blur-xs">
            <ChevronDown className="h-4 w-4 text-[#8c703a]" strokeWidth={1.5} />
          </span>
        </a>
      </div>

      {/* Preserved bottom-left song control & YouTube link for Laapataa Ladies - Sajni */}
      <div className="no-print fixed bottom-6 left-6 z-40 flex items-center gap-2 sm:bottom-8 sm:left-8">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={
            isAudible
              ? `Pause ${WEDDING.song.title} from ${WEDDING.song.movie}`
              : `Play ${WEDDING.song.title} from ${WEDDING.song.movie}`
          }
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#1e2f4a]/16 bg-white/90 px-3.5 py-2 text-[#1e2f4a] shadow-[0_6px_20px_rgba(30,47,74,0.12)] backdrop-blur-xs transition-all duration-200 hover:bg-white cursor-pointer"
        >
          <Music
            className={`h-3.5 w-3.5 shrink-0 text-[#b89552] ${isAudible ? 'animate-pulse' : ''}`}
            strokeWidth={1.8}
          />
          <span className="hidden max-w-[190px] truncate font-serif text-sm italic sm:inline">
            {isAudible
              ? audioSource === 'youtube'
                ? `${WEDDING.song.title} · ${WEDDING.song.movie}`
                : 'Soft Wedding Melody'
              : `${WEDDING.song.title} · Tap to play`}
          </span>
        </button>

        <a
          href={WEDDING.song.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${WEDDING.song.title} from ${WEDDING.song.movie} on YouTube`}
          className="hidden min-h-[40px] items-center rounded-full border border-[#1e2f4a]/12 bg-white/80 px-3 py-2 font-display text-[9px] tracking-[0.18em] text-[#546c88] uppercase backdrop-blur-xs transition-colors hover:bg-white hover:text-[#1e2f4a] md:inline-flex"
        >
          YouTube
        </a>
      </div>

      {/* Preserved bottom-right floating audio mute/unmute toggle */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isAudible ? 'Mute wedding song' : 'Unmute wedding song'}
        aria-pressed={!isAudible}
        className="no-print fixed right-6 bottom-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#1e2f4a]/20 bg-white/92 text-[#1e2f4a] shadow-[0_6px_20px_rgba(30,47,74,0.14)] backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b89552] cursor-pointer sm:right-8 sm:bottom-8"
      >
        {isAudible ? (
          <Volume2 className="h-4 w-4" strokeWidth={1.6} />
        ) : (
          <VolumeX className="h-4 w-4" strokeWidth={1.6} />
        )}
      </button>
    </section>
  );
}
