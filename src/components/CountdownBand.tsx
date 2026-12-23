import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { getCountdown } from '../utils/wedding';

export default function CountdownBand() {
  const [countdown, setCountdown] = useState(() => getCountdown(WEDDING.targetIso));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(WEDDING.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const cells = [
    { value: countdown.days, unit: 'Days' },
    { value: countdown.hours, unit: 'Hours' },
    { value: countdown.mins, unit: 'Mins' },
    { value: countdown.secs, unit: 'Secs' },
  ];

  return (
    <section
      aria-label="Wedding countdown"
      className="bg-star-lattice border-b border-[#1e2f4a]/10 px-6 py-20 text-center sm:py-24"
    >
      <p className="font-display text-[11px] tracking-[0.32em] text-[#546c88] uppercase">
        {countdown.label}
      </p>

      <div
        data-testid="countdown-grid"
        className="mx-auto mt-7 grid max-w-md grid-cols-4 border border-[#1e2f4a]/16 bg-white/55 backdrop-blur-[1px]"
      >
        {cells.map((cell, idx) => (
          <div
            key={cell.unit}
            className={`flex flex-col items-center justify-center px-2 py-5 sm:py-6 ${
              idx < cells.length - 1 ? 'border-r border-[#1e2f4a]/14' : ''
            }`}
          >
            <span className="font-serif text-3xl font-normal text-[#1e2f4a] tabular-nums sm:text-4xl">
              {cell.value}
            </span>
            <span className="mt-1.5 font-display text-[9px] tracking-[0.24em] text-[#546c88] uppercase sm:text-[10px]">
              {cell.unit}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
