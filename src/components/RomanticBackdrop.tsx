import type { CSSProperties } from 'react';
import { WEDDING } from '../data/wedding';

interface RomanticBackdropProps {
  parallax?: { x: number; y: number };
  showBottomMist?: boolean;
}

const DUST_PARTICLES = [
  { id: 1, left: '16%', top: '62%', size: 4, dur: '6.2s', delay: '-0.5s', dx: '18px' },
  { id: 2, left: '26%', top: '74%', size: 3, dur: '7.4s', delay: '-2.1s', dx: '-14px' },
  { id: 3, left: '36%', top: '54%', size: 5, dur: '8.1s', delay: '-3.4s', dx: '22px' },
  { id: 4, left: '44%', top: '68%', size: 3.5, dur: '6.8s', delay: '-1.2s', dx: '-18px' },
  { id: 5, left: '52%', top: '58%', size: 4.5, dur: '7.9s', delay: '-4.0s', dx: '16px' },
  { id: 6, left: '61%', top: '72%', size: 3, dur: '6.5s', delay: '-2.8s', dx: '-12px' },
  { id: 7, left: '72%', top: '60%', size: 4, dur: '8.3s', delay: '-5.1s', dx: '20px' },
  { id: 8, left: '82%', top: '66%', size: 3.5, dur: '7.1s', delay: '-1.7s', dx: '-16px' },
  { id: 9, left: '22%', top: '38%', size: 3, dur: '7.8s', delay: '-3.0s', dx: '14px' },
  { id: 10, left: '49%', top: '34%', size: 4, dur: '6.9s', delay: '-0.9s', dx: '-10px' },
  { id: 11, left: '68%', top: '42%', size: 3, dur: '8.4s', delay: '-4.6s', dx: '12px' },
  { id: 12, left: '31%', top: '28%', size: 2.5, dur: '7.2s', delay: '-2.4s', dx: '-8px' },
];

export default function RomanticBackdrop({
  parallax = { x: 0, y: 0 },
  showBottomMist = true,
}: RomanticBackdropProps) {
  const bgStyle: CSSProperties = {
    transform: `translate3d(${parallax.x * -10}px, ${parallax.y * -8}px, 0) scale(1.04)`,
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  const cloudStyle: CSSProperties = {
    transform: `translate3d(${parallax.x * 14}px, ${parallax.y * 8}px, 0)`,
    transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Watercolor sky & rose background */}
      <div className="absolute inset-0" style={bgStyle}>
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={WEDDING.cartoonBackdropWideImg} />
          <img
            src={WEDDING.cartoonBackdropPortraitImg}
            alt=""
            referrerPolicy="no-referrer"
            className="animate-ken-burns h-full w-full object-cover object-center opacity-95"
          />
        </picture>
      </div>

      {/* Soft sky-blue & pastel ivory wash */}
      <div
        className="absolute inset-0"
        style={{
          background: showBottomMist
            ? 'linear-gradient(180deg, rgba(242,248,253,0.68) 0%, rgba(235,245,253,0.16) 28%, rgba(251,246,238,0.12) 58%, rgba(242,248,253,0.88) 84%, rgba(242,248,253,0.98) 100%)'
            : 'linear-gradient(180deg, rgba(242,248,253,0.58) 0%, rgba(235,245,253,0.12) 34%, rgba(251,246,238,0.12) 68%, rgba(242,248,253,0.92) 100%)',
        }}
      />

      {/* Golden diagonal sunlight rays */}
      <div
        className="sunray-sweep absolute -top-[18%] left-1/2 h-[115%] w-[85%] -translate-x-1/2"
        style={{
          background:
            'conic-gradient(from 160deg at 50% 0%, transparent 0deg, rgba(247,227,178,0.42) 12deg, transparent 22deg, rgba(255,246,219,0.34) 30deg, transparent 42deg, rgba(242,216,158,0.36) 52deg, transparent 62deg)',
          filter: 'blur(12px)',
        }}
      />

      {/* Softly feathered drifting painted mist clouds for depth parallax */}
      <div className="absolute inset-0" style={cloudStyle}>
        <svg
          viewBox="0 0 1440 400"
          className="cloud-layer-a absolute top-[6%] left-0 h-auto w-[112%] max-w-none opacity-38"
        >
          <defs>
            <filter id="mist-blur-a" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <g fill="#ffffff" filter="url(#mist-blur-a)">
            <ellipse cx="160" cy="128" rx="130" ry="34" />
            <ellipse cx="255" cy="108" rx="92" ry="30" />
            <ellipse cx="320" cy="132" rx="85" ry="26" />
            <ellipse cx="1160" cy="152" rx="150" ry="36" />
            <ellipse cx="1265" cy="134" rx="105" ry="30" />
          </g>
        </svg>

        <svg
          viewBox="0 0 1440 360"
          className="cloud-layer-b absolute bottom-[10%] -left-[6%] h-auto w-[114%] max-w-none opacity-48"
        >
          <defs>
            <filter id="mist-blur-b" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="20" />
            </filter>
          </defs>
          <g fill="#ffffff" filter="url(#mist-blur-b)">
            <ellipse cx="210" cy="240" rx="180" ry="44" />
            <ellipse cx="345" cy="214" rx="125" ry="38" />
            <ellipse cx="1100" cy="236" rx="190" ry="46" />
            <ellipse cx="945" cy="216" rx="120" ry="36" />
          </g>
        </svg>
      </div>

      {/* Floating glowing champagne-gold dust particles */}
      <div className="absolute inset-0">
        {DUST_PARTICLES.map((p) => {
          const style: CSSProperties = {
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.dur,
            animationDelay: p.delay,
            background:
              'radial-gradient(circle, rgba(255,249,230,0.95) 0%, rgba(215,184,116,0.75) 55%, rgba(215,184,116,0) 100%)',
            boxShadow: '0 0 10px rgba(215, 184, 116, 0.55)',
            '--dust-x': p.dx,
          } as CSSProperties;
          return <span key={p.id} className="dust-mote absolute rounded-full" style={style} />;
        })}
      </div>

      {/* Delicate Islamic-inspired gold outer hairline border + corner star rosettes */}
      <div className="absolute inset-3 border border-[#b89552]/40 sm:inset-4">
        <span className="absolute -top-[5px] -left-[5px] h-2.5 w-2.5 rotate-45 border border-[#b89552]/70 bg-[#f7fbff]" />
        <span className="absolute -top-[5px] -right-[5px] h-2.5 w-2.5 rotate-45 border border-[#b89552]/70 bg-[#f7fbff]" />
        <span className="absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 rotate-45 border border-[#b89552]/70 bg-[#f7fbff]" />
        <span className="absolute -right-[5px] -bottom-[5px] h-2.5 w-2.5 rotate-45 border border-[#b89552]/70 bg-[#f7fbff]" />
      </div>

      {/* Subtle delicate swaying floral corner sprays (pink blush roses & sage leaves) */}
      <svg
        viewBox="0 0 220 220"
        className="floral-sway-l absolute bottom-2 left-2 h-28 w-28 opacity-85 sm:bottom-3 sm:left-3 sm:h-40 sm:w-40 md:h-48 md:w-48"
      >
        <g fill="none" strokeLinecap="round">
          <path d="M12 208 C36 168, 74 134, 132 106" stroke="#859f87" strokeWidth="2.2" />
          <path d="M18 206 C46 190, 90 176, 152 174" stroke="#7d987e" strokeWidth="2" />
          {/* Eucalyptus leaves */}
          <ellipse cx="48" cy="172" rx="12" ry="6" transform="rotate(-38 48 172)" fill="#9cb59c" fillOpacity="0.82" />
          <ellipse cx="76" cy="146" rx="13" ry="6" transform="rotate(-48 76 146)" fill="#89a58b" fillOpacity="0.78" />
          <ellipse cx="108" cy="120" rx="11" ry="5" transform="rotate(-28 108 120)" fill="#a8bfa6" fillOpacity="0.75" />
          <ellipse cx="86" cy="184" rx="12" ry="5.5" transform="rotate(-12 86 184)" fill="#9eb69d" fillOpacity="0.78" />
          <ellipse cx="122" cy="176" rx="10" ry="4.5" transform="rotate(-4 122 176)" fill="#8ca68e" fillOpacity="0.72" />
          {/* Pink blush & ivory roses */}
          <g transform="translate(44, 178)">
            <circle r="15" fill="#f5dde2" stroke="#d5a6b1" strokeWidth="0.9" />
            <circle r="9" fill="#edd0d8" />
            <circle r="4" fill="#d9a3b1" />
          </g>
          <g transform="translate(76, 166)">
            <circle r="12" fill="#fffaf3" stroke="#dacabb" strokeWidth="0.8" />
            <circle r="6" fill="#f3e6d6" />
          </g>
          <g transform="translate(26, 146)">
            <circle r="10" fill="#e2eef9" stroke="#b8cee4" strokeWidth="0.8" />
            <circle r="4" fill="#c7dcef" />
          </g>
          <g transform="translate(106, 186)">
            <circle r="8.5" fill="#f6e0e4" stroke="#d8aab5" strokeWidth="0.7" />
          </g>
        </g>
      </svg>

      <svg
        viewBox="0 0 220 220"
        className="floral-sway-r absolute right-2 bottom-2 h-28 w-28 opacity-85 sm:right-3 sm:bottom-3 sm:h-40 sm:w-40 md:h-48 md:w-48"
      >
        <g transform="translate(220, 0) scale(-1, 1)" fill="none" strokeLinecap="round">
          <path d="M12 208 C36 168, 74 134, 132 106" stroke="#859f87" strokeWidth="2.2" />
          <path d="M18 206 C46 190, 90 176, 152 174" stroke="#7d987e" strokeWidth="2" />
          <ellipse cx="48" cy="172" rx="12" ry="6" transform="rotate(-38 48 172)" fill="#9cb59c" fillOpacity="0.82" />
          <ellipse cx="76" cy="146" rx="13" ry="6" transform="rotate(-48 76 146)" fill="#89a58b" fillOpacity="0.78" />
          <ellipse cx="108" cy="120" rx="11" ry="5" transform="rotate(-28 108 120)" fill="#a8bfa6" fillOpacity="0.75" />
          <ellipse cx="86" cy="184" rx="12" ry="5.5" transform="rotate(-12 86 184)" fill="#9eb69d" fillOpacity="0.78" />
          <ellipse cx="122" cy="176" rx="10" ry="4.5" transform="rotate(-4 122 176)" fill="#8ca68e" fillOpacity="0.72" />
          <g transform="translate(44, 178)">
            <circle r="15" fill="#f5dde2" stroke="#d5a6b1" strokeWidth="0.9" />
            <circle r="9" fill="#edd0d8" />
            <circle r="4" fill="#d9a3b1" />
          </g>
          <g transform="translate(76, 166)">
            <circle r="12" fill="#fffaf3" stroke="#dacabb" strokeWidth="0.8" />
            <circle r="6" fill="#f3e6d6" />
          </g>
          <g transform="translate(26, 146)">
            <circle r="10" fill="#e2eef9" stroke="#b8cee4" strokeWidth="0.8" />
            <circle r="4" fill="#c7dcef" />
          </g>
          <g transform="translate(106, 186)">
            <circle r="8.5" fill="#f6e0e4" stroke="#d8aab5" strokeWidth="0.7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
