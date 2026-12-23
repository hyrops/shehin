import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Invitation sections"
      className={`no-print fixed top-0 right-0 left-0 z-40 transform-gpu transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#1f304a]/96 shadow-[0_4px_20px_rgba(15,25,42,0.18)] backdrop-blur-md'
          : 'bg-transparent pointer-events-none opacity-0'
      }`}
    >
      {/* Subtle scroll progress bar at top edge */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#d6c297]/80 transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5 sm:px-10">
        <a
          href="#hero"
          className="font-serif text-lg italic tracking-[0.14em] text-[#eef4fa] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
        >
          S &amp; S
        </a>

        <div className="flex items-center gap-5 sm:gap-8">
          <a
            href="#details"
            className="font-display text-[10px] tracking-[0.22em] text-[#d8e3ef] uppercase transition-colors hover:text-white whitespace-nowrap shrink-0 sm:text-[11px]"
          >
            Details
          </a>
          <a
            href="#family"
            className="font-display text-[10px] tracking-[0.22em] text-[#d8e3ef] uppercase transition-colors hover:text-white whitespace-nowrap shrink-0 sm:text-[11px]"
          >
            Family
          </a>
          <a
            href="#wishes"
            className="font-display text-[10px] tracking-[0.22em] text-[#d8e3ef] uppercase transition-colors hover:text-white whitespace-nowrap shrink-0 sm:text-[11px]"
          >
            Wishes
          </a>
        </div>
      </div>
    </nav>
  );
}
