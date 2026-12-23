import { WEDDING } from '../data/wedding';

export default function FamiliesSection() {
  return (
    <section
      id="family"
      className="bg-navy-clouds relative overflow-hidden px-6 py-24 text-[#f0f5fa] sm:py-32"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <div className="max-w-lg">
          <p className="font-display text-[11px] tracking-[0.3em] text-[#b9cde2] uppercase">
            Two Families, One Bond
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-[1.15] text-white sm:text-5xl">
            With the blessings
            <br />
            <em className="italic text-[#d8e3ef]">of our families</em>
          </h2>
          <span aria-hidden="true" className="mt-5 block h-px w-10 bg-white/30" />
        </div>

        {/* Two side-by-side cards with central 8-point star emblem */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-6">
          {/* Groom Card */}
          <div className="flex flex-col justify-between border border-white/25 bg-white/[0.03] p-8 backdrop-blur-[2px] sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-normal tracking-[0.2em] text-white uppercase sm:text-[26px]">
                {WEDDING.groomFull}
              </h3>
              <p className="mt-2 font-display text-[10px] tracking-[0.28em] text-[#b9cde2] uppercase">
                Son of
              </p>
              <p className="mt-6 font-serif text-xl font-medium leading-relaxed text-white sm:text-[22px]">
                {WEDDING.groomFather}
                <br />
                <span className="font-normal text-[#c8d8e8]">&amp;</span> {WEDDING.groomMother}
              </p>
            </div>

            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="font-serif text-base italic leading-relaxed text-[#d4e0ec]">
                {WEDDING.groomHouse},
                <br />
                {WEDDING.groomPost}
              </p>
              <p className="mt-2 font-serif text-sm text-[#b9cde2] tabular-nums">
                Ph: {WEDDING.phones[0]}, {WEDDING.phones[1]}
              </p>
            </div>
          </div>

          {/* Central Islamic Star Medallion divider */}
          <div
            aria-hidden="true"
            className="flex flex-row items-center justify-center gap-4 md:flex-col"
          >
            <span className="block h-px w-12 bg-white/25 md:h-12 md:w-px" />
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-[#1f314b]/45">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-[#e6eef6]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <rect x="6" y="6" width="12" height="12" />
                <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
                <circle cx="12" cy="12" r="2.2" />
              </svg>
            </span>
            <span className="block h-px w-12 bg-white/25 md:h-12 md:w-px" />
          </div>

          {/* Bride Card */}
          <div className="flex flex-col justify-between border border-white/25 bg-white/[0.03] p-8 backdrop-blur-[2px] sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-normal tracking-[0.2em] text-white uppercase sm:text-[26px]">
                {WEDDING.brideFull}
              </h3>
              <p className="mt-2 font-display text-[10px] tracking-[0.28em] text-[#b9cde2] uppercase">
                Daughter of
              </p>
              <p className="mt-6 font-serif text-xl font-medium leading-relaxed text-white sm:text-[22px]">
                {WEDDING.brideFather}
                <br />
                <span className="font-normal text-[#c8d8e8]">&amp;</span> {WEDDING.brideMother}
              </p>
            </div>

            <div className="mt-8 border-t border-white/20 pt-5">
              <p className="font-serif text-base italic leading-relaxed text-[#d4e0ec]">
                {WEDDING.brideHouse},
                <br />
                {WEDDING.bridePost}
              </p>
            </div>
          </div>
        </div>

        {/* Compliments line */}
        <div className="mt-14 border-t border-white/20 pt-8 text-center">
          <p className="font-display text-[10px] tracking-[0.3em] text-[#b9cde2] uppercase sm:text-[11px]">
            With Best Compliments From
          </p>
          <p className="mt-3 font-serif text-xl italic text-white sm:text-2xl">
            {WEDDING.complimentsFrom}
          </p>
        </div>
      </div>
    </section>
  );
}
