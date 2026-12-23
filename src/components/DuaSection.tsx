import { WEDDING } from '../data/wedding';

export default function DuaSection() {
  return (
    <section
      aria-label="Blessings and Prophetic Du'a"
      className="bg-star-lattice border-b border-[#1e2f4a]/10 px-6 py-24 text-center sm:py-32"
    >
      <div className="mx-auto max-w-2xl">
        <p className="font-display text-[11px] tracking-[0.3em] text-[#546c88] uppercase">
          With Love
        </p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-[1.15] text-[#1e2f4a] sm:text-5xl md:text-[54px]">
          Blessings from
          <br />
          <em className="italic text-[#3d5980]">family and friends</em>
        </h2>

        <span aria-hidden="true" className="mx-auto my-8 block h-px w-12 bg-[#1e2f4a]/35" />

        <p className="font-serif text-2xl italic text-[#1e2f4a] sm:text-[26px]">
          Barakallahu Lakuma
        </p>
        <p className="mt-2 font-display text-[11px] tracking-[0.3em] text-[#546c88] uppercase">
          {WEDDING.groomShort} &amp; {WEDDING.brideShort}
        </p>

        <span aria-hidden="true" className="mx-auto my-7 block h-px w-12 bg-[#1e2f4a]/30" />

        <p
          lang="ar"
          dir="rtl"
          className="font-arabic text-2xl leading-[1.9] text-[#a6843f] sm:text-3xl md:text-[34px]"
        >
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>

        <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-[1.7] italic text-[#3a5273] sm:text-xl">
          “May Allah bless you both, and shower His blessings upon you, and{' '}
          <em className="text-[#1e2f4a]">unite you together in goodness.</em>”
        </p>
        <p className="mt-4 font-display text-[10px] tracking-[0.28em] text-[#546c88] uppercase">
          The Prophetic Du’a for the Newly Wed
        </p>
      </div>
    </section>
  );
}
