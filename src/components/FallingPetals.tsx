import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  hue: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 12, duration: '15s', delay: '-2s', sway: '42px', hue: 'rgba(176, 206, 232, 0.72)' },
  { id: 2, left: '14%', size: 9, duration: '19s', delay: '-7s', sway: '-34px', hue: 'rgba(205, 224, 242, 0.75)' },
  { id: 3, left: '22%', size: 14, duration: '17s', delay: '-11s', sway: '48px', hue: 'rgba(155, 190, 222, 0.68)' },
  { id: 4, left: '31%', size: 10, duration: '21s', delay: '-4s', sway: '-40px', hue: 'rgba(220, 235, 248, 0.78)' },
  { id: 5, left: '42%', size: 11, duration: '16s', delay: '-9s', sway: '36px', hue: 'rgba(166, 199, 229, 0.65)' },
  { id: 6, left: '53%', size: 13, duration: '20s', delay: '-14s', sway: '-46px', hue: 'rgba(192, 216, 238, 0.74)' },
  { id: 7, left: '64%', size: 9, duration: '18s', delay: '-3s', sway: '30px', hue: 'rgba(216, 231, 246, 0.72)' },
  { id: 8, left: '72%', size: 14, duration: '22s', delay: '-12s', sway: '-52px', hue: 'rgba(148, 184, 218, 0.62)' },
  { id: 9, left: '81%', size: 10, duration: '16s', delay: '-6s', sway: '40px', hue: 'rgba(198, 221, 242, 0.74)' },
  { id: 10, left: '90%', size: 12, duration: '19s', delay: '-15s', sway: '-38px', hue: 'rgba(170, 202, 231, 0.68)' },
  { id: 11, left: '27%', size: 8, duration: '23s', delay: '-18s', sway: '28px', hue: 'rgba(226, 238, 250, 0.72)' },
  { id: 12, left: '68%', size: 11, duration: '17s', delay: '-10s', sway: '-32px', hue: 'rgba(160, 194, 226, 0.64)' },
];

export default function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="petal-layer pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PETALS.map((petal) => {
        const style: CSSProperties = {
          left: petal.left,
          top: '-24px',
          width: `${petal.size}px`,
          height: `${petal.size * 1.25}px`,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
          background: `radial-gradient(circle at 30% 30%, #ffffff 0%, ${petal.hue} 65%, rgba(122, 159, 198, 0.55) 100%)`,
          borderRadius: '75% 15% 75% 25%',
          boxShadow: '0 2px 6px rgba(30, 47, 74, 0.08)',
          '--petal-sway': petal.sway,
        } as CSSProperties;

        return <span key={petal.id} className="petal-item absolute block" style={style} />;
      })}
    </div>
  );
}
