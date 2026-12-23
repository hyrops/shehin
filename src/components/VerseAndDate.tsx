import { WEDDING } from '../data/wedding';

const MARQUEE_ITEMS = [
  WEDDING.groomFull,
  WEDDING.brideFull,
  `${WEDDING.weekday} · ${WEDDING.dayNumber} ${WEDDING.monthFull} ${WEDDING.year}`,
  WEDDING.hijriDate,
  WEDDING.venueName,
  `${WEDDING.venueShortCity} · Kerala`,
];

export default function VerseAndDate() {
  return (
    <>
      <section
        id="verse"
        className="bg-navy-clouds relative overflow-hidden px-6 py-24 text-[#f0f5fa] sm:py-32"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-start">
          {/* Gold Bismillah */}
          <p className="font-arabic text-3xl leading-relaxed text-[#d4b678] sm:text-4xl">
            {WEDDING.bismillahSymbol}
          </p>

          <p className="mt-4 font-display text-[11px] tracking-[0.28em] text-[#b9cde2] uppercase">
            Nikkah &amp; Wedding · {WEDDING.year}
          </p>

          {/* Qur'an verse with subtle vertical hairline matching the reference */}
          <blockquote className="mt-6 border-l border-white/35 pl-5 sm:pl-6">
            <p className="font-serif text-lg leading-[1.7] italic text-[#f2f6fb] sm:text-xl md:text-[22px]">
              “And among His signs is that He created for you mates from among yourselves, that you
              may dwell in tranquillity with them, and He has placed between you affection and
              mercy.”
            </p>
            <footer className="mt-3 font-display text-[10px] tracking-[0.26em] text-[#b9cde2] uppercase sm:text-[11px]">
              Qur’an · Ar-Rum 30:21
            </footer>
          </blockquote>

          <p className="mt-10 font-serif text-lg italic text-[#d8e3ef] sm:text-xl">
            By the grace of the Almighty
          </p>

          {/* 4-cell Date Grid matching the reference */}
          <div className="mt-6 grid w-full max-w-md grid-cols-4 border border-white/30 bg-[#1e2f4a]/25 backdrop-blur-[2px]">
            <div className="flex flex-col items-center justify-center border-r border-white/25 px-2 py-4 text-center">
              <span className="font-serif text-2xl font-normal tracking-wide text-white tabular-nums sm:text-3xl">
                {WEDDING.dayNumber}
              </span>
              <span className="mt-1 font-display text-[9px] tracking-[0.22em] text-[#c3d3e5] uppercase sm:text-[10px]">
                Date
              </span>
            </div>
            <div className="flex flex-col items-center justify-center border-r border-white/25 px-2 py-4 text-center">
              <span className="font-serif text-2xl font-normal tracking-wide text-white sm:text-3xl">
                {WEDDING.monthShort}
              </span>
              <span className="mt-1 font-display text-[9px] tracking-[0.22em] text-[#c3d3e5] uppercase sm:text-[10px]">
                Month
              </span>
            </div>
            <div className="flex flex-col items-center justify-center border-r border-white/25 px-2 py-4 text-center">
              <span className="font-serif text-2xl font-normal tracking-wide text-white tabular-nums sm:text-3xl">
                {WEDDING.year}
              </span>
              <span className="mt-1 font-display text-[9px] tracking-[0.22em] text-[#c3d3e5] uppercase sm:text-[10px]">
                Year
              </span>
            </div>
            <div className="flex flex-col items-center justify-center px-2 py-4 text-center">
              <span className="font-serif text-2xl font-normal tracking-wide text-white tabular-nums sm:text-3xl whitespace-nowrap">
                {WEDDING.nikkahTimeShort}
              </span>
              <span className="mt-1 font-display text-[9px] tracking-[0.22em] text-[#c3d3e5] uppercase sm:text-[10px]">
                Nikkah
              </span>
            </div>
          </div>

          <p className="mt-4 font-display text-[11px] tracking-[0.24em] text-[#d4b678] uppercase">
            {WEDDING.hijriDate} · Insha Allah
          </p>
        </div>
      </section>

      {/* Scrolling Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="bg-navy-clouds relative overflow-hidden border-t border-white/20 py-4 text-[#e7eef6]"
      >
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-6 inline-flex items-center gap-6 font-serif text-lg italic tracking-[0.06em] whitespace-nowrap sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-xs text-[#d4b678]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
