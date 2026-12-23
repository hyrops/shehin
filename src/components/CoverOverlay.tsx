import { Music } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import RomanticBackdrop from './RomanticBackdrop';
import RomanticCoupleScene from './RomanticCoupleScene';

interface CoverOverlayProps {
  open: boolean;
  onOpen: () => void;
}

export default function CoverOverlay({ open, onOpen }: CoverOverlayProps) {
  return (
    <div
      data-testid="cover-overlay"
      aria-hidden={open}
      className={`no-print fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#f2f8fd] transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open
          ? 'pointer-events-none scale-[1.06] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Scene 1: Dreamy watercolor sky, drifting clouds, sunrays, dust & swaying florals */}
      <RomanticBackdrop showBottomMist />

      {/* Scene 1: Arabic Bismillah calligraphy fading in softly */}
      <header className="opening-bismillah relative z-10 flex flex-col items-center px-6 pt-7 text-center sm:pt-9">
        <p
          className="font-arabic text-3xl leading-relaxed text-[#b89552] sm:text-4xl"
          style={{ textShadow: '0 1px 14px rgba(255,255,255,0.95)' }}
        >
          {WEDDING.bismillahSymbol}
        </p>
        <p className="mt-1 font-display text-[10px] tracking-[0.34em] text-[#455f7d] uppercase sm:text-[11px]">
          Nikkah &amp; Wedding Invitation
        </p>
      </header>

      {/* Scene 2: Romantic Couple Entrance & Continuous Hand-Holding Choreography */}
      <div className="relative z-10 my-auto flex w-full items-center justify-center px-3">
        <RomanticCoupleScene compact isOpening={!open} />
      </div>

      {/* Scenes 3, 4 & 5: Shimmering Names, Wedding Date & Glowing Open Invitation CTA */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 pb-7 text-center sm:pb-9">
        {/* Scene 3: Names Reveal with subtle champagne-gold shimmer and soft mist halo for legibility */}
        <div className="opening-names relative flex flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-10 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(247,251,255,0.88) 0%, rgba(242,248,253,0.52) 56%, rgba(242,248,253,0) 100%)',
            }}
          />
          <h2
            className="font-display text-3xl font-normal leading-tight tracking-[0.22em] uppercase sm:text-4xl"
            style={{ textShadow: '0 1px 16px rgba(247,251,255,0.92)' }}
          >
            <span className="text-gold-shimmer block sm:inline">
              {WEDDING.groomShort}
            </span>{' '}
            <span className="my-0.5 block font-serif text-xl italic tracking-normal text-[#b89552] normal-case sm:mx-1.5 sm:my-0 sm:inline sm:text-2xl">
              with
            </span>{' '}
            <span className="text-gold-shimmer block sm:inline">
              {WEDDING.brideShort}
            </span>
          </h2>
        </div>

        {/* Scene 4: Wedding Date */}
        <div className="opening-date flex flex-col items-center">
          <span aria-hidden="true" className="my-3 block h-px w-14 bg-[#b89552]/75" />
          <p className="font-serif text-lg italic tracking-[0.05em] text-[#2f4767] sm:text-xl">
            {WEDDING.displayDate}
          </p>
        </div>

        {/* Scene 5: Glowing Open Invitation Button */}
        <div className="opening-cta flex flex-col items-center">
          <button
            type="button"
            onClick={onOpen}
            className="btn-invite-glow mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#d7b874]/55 bg-[#1e2f4a] px-10 py-3 font-display text-[11px] tracking-[0.28em] text-[#f7fbff] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#294063] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b89552] active:translate-y-0 cursor-pointer whitespace-nowrap"
          >
            Open Invitation
          </button>

          <p className="mt-3 inline-flex items-center gap-1.5 font-serif text-xs italic text-[#546c88]">
            <Music className="h-3 w-3 text-[#b89552]" strokeWidth={1.8} />
            Plays “{WEDDING.song.title}” from {WEDDING.song.movie}
          </p>
        </div>
      </div>
    </div>
  );
}
