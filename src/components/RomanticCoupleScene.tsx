import { useId } from 'react';
import brideArmLeft from '../assets/images/bride_arm_left.webp';
import brideBase from '../assets/images/bride_base.webp';
import groomArmRight from '../assets/images/groom_arm_right.webp';
import groomBase from '../assets/images/groom_base.webp';
import veilCutout from '../assets/images/veil_cutout.webp';

interface RomanticCoupleSceneProps {
  compact?: boolean;
  isOpening?: boolean;
}

/**
 * Luxury 2.5D semi-realistic animated Muslim bride (Sulekha) and groom (Shehin).
 * Uses extracted transparent multi-layer illustrations (separate body, articulated
 * reaching arms, sheer flowing bridal veil, and pixel-aligned blinking eyelids)
 * inside a shared SVG stage so every joint, veil crown, and hand clasp stays
 * mathematically aligned across desktop and mobile viewports.
 */
export default function RomanticCoupleScene({
  compact = false,
  isOpening = false,
}: RomanticCoupleSceneProps) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;

  return (
    <div
      data-testid="animated-romantic-couple"
      className="relative mx-auto flex w-full items-center justify-center select-none"
    >
      <svg
        viewBox="-68 22 1136 764"
        className={`h-auto overflow-visible ${
          compact
            ? 'w-[min(100vw,460px)] sm:w-[510px] md:w-[560px] lg:w-[620px] max-h-[52vh]'
            : 'w-[min(100vw,470px)] sm:w-[560px] md:w-[640px] lg:w-[710px] max-h-[56vh]'
        }`}
        role="img"
        aria-label="Romantic 2.5D animated illustration of Shehin and Sulekha turning toward each other, blinking naturally, breathing softly, with flowing veil and gently holding hands"
      >
        <defs>
          {/* Warm sunlit aura behind the couple */}
          <radialGradient id={id('aura')} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#fff9eb" stopOpacity="0.92" />
            <stop offset="56%" stopColor="#eef6fd" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#eef6fd" stopOpacity="0" />
          </radialGradient>

          {/* Golden champagne shimmer bloom when hands meet */}
          <radialGradient id={id('hand-glow')} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff2c8" stopOpacity="0.92" />
            <stop offset="46%" stopColor="#f5ced8" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#f5ced8" stopOpacity="0" />
          </radialGradient>

          {/* Soft cloud pillow grounding the couple */}
          <linearGradient id={id('cloud-front')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#dceaf7" stopOpacity="0.95" />
          </linearGradient>

          {/* Antique champagne-gold gradients */}
          <linearGradient id={id('arch-gold')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b58d42" />
            <stop offset="50%" stopColor="#e6c881" />
            <stop offset="100%" stopColor="#ae853a" />
          </linearGradient>

          {/* Natural skin-tone eyelid gradients matching exact sampled face tones */}
          <linearGradient id={id('lid-bride')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2b498" />
            <stop offset="76%" stopColor="#d0997c" />
            <stop offset="100%" stopColor="#b67e63" />
          </linearGradient>
          <linearGradient id={id('lid-groom')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d8a585" />
            <stop offset="76%" stopColor="#c28b69" />
            <stop offset="100%" stopColor="#a77252" />
          </linearGradient>

          {/* Soft radial gradients for feather-smooth clouds & shadows (60fps, zero blur filters) */}
          <radialGradient id={id('cloud-puff')} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="62%" stopColor="#eaf3fc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#e4effa" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('cloud-back')} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5faff" stopOpacity="0.92" />
            <stop offset="58%" stopColor="#e4effa" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#e4effa" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('contact-shadow')} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2c3d59" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#2c3d59" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#2c3d59" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Islamic pointed-arch antique-gold halo framing the couple */}
        <g
          aria-hidden="true"
          opacity="0.78"
          className={isOpening ? 'opening-bismillah' : ''}
        >
          <path
            d="M150 734 L150 364 Q150 112 500 44 Q850 112 850 364 L850 734"
            fill={`url(#${id('aura')})`}
            stroke={`url(#${id('arch-gold')})`}
            strokeWidth="2.4"
            strokeOpacity="0.82"
          />
          <path
            d="M170 734 L170 370 Q170 132 500 68 Q830 132 830 370 L830 734"
            fill="none"
            stroke={`url(#${id('arch-gold')})`}
            strokeWidth="1.2"
            strokeDasharray="6 9"
            opacity="0.72"
          />
          {/* Top Islamic finial crescent & star */}
          <circle cx="500" cy="44" r="6.5" fill="#c39b4f" />
          <path
            d="M500 22 L503.4 31.6 L513 34.4 L503.4 37.2 L500 46.8 L496.6 37.2 L487 34.4 L496.6 31.6 Z"
            fill="#d9b76b"
            stroke="#a88038"
            strokeWidth="0.7"
          />
        </g>

        {/* Delicate floating blush blossoms on arch shoulders */}
        <g aria-hidden="true" opacity="0.9">
          <g transform="translate(174, 286)">
            <ellipse cx="-16" cy="10" rx="14" ry="6" transform="rotate(-32 -16 10)" fill="#96b298" />
            <circle r="15" fill="#f7dfe4" stroke="#d4a4af" strokeWidth="1" />
            <circle r="7" fill="#e6b3bf" />
          </g>
          <g transform="translate(826, 286)">
            <ellipse cx="16" cy="10" rx="14" ry="6" transform="rotate(32 16 10)" fill="#96b298" />
            <circle r="15" fill="#f7dfe4" stroke="#d4a4af" strokeWidth="1" />
            <circle r="7" fill="#e6b3bf" />
          </g>
        </g>

        {/* Gentle twinkling champagne-gold & blush sparkles */}
        <g aria-hidden="true">
          <path
            className="rc-sparkle-1"
            d="M250 176 L254 190 L268 194 L254 198 L250 212 L246 198 L232 194 L246 190 Z"
            fill="#c9a252"
          />
          <path
            className="rc-sparkle-2"
            d="M750 182 L754 194 L766 198 L754 202 L750 214 L746 202 L734 198 L746 194 Z"
            fill="#d9b76b"
          />
          <path
            className="rc-sparkle-3"
            d="M696 320 L700 330 L710 334 L700 338 L696 348 L692 338 L682 334 L692 330 Z"
            fill="#dfa0af"
          />
          <path
            className="rc-sparkle-2"
            d="M174 378 L177 386 L185 389 L177 392 L174 400 L171 392 L163 389 L171 386 Z"
            fill="#c9a252"
          />
        </g>

        {/* Soft back cloud bank grounding the couple */}
        <g aria-hidden="true">
          <ellipse cx="320" cy="728" rx="220" ry="52" fill={`url(#${id('cloud-back')})`} />
          <ellipse cx="678" cy="728" rx="220" ry="52" fill={`url(#${id('cloud-back')})`} />
          <ellipse cx="500" cy="730" rx="290" ry="56" fill={`url(#${id('cloud-back')})`} />
        </g>

        {/* Subtle warm contact shadows directly beneath bride & groom */}
        <g aria-hidden="true">
          <ellipse cx="348" cy="728" rx="160" ry="22" fill={`url(#${id('contact-shadow')})`} />
          <ellipse cx="688" cy="728" rx="115" ry="18" fill={`url(#${id('contact-shadow')})`} />
        </g>

        {/* ============================================================
            GROOM — SHEHIN (Rendered first so bride's hand rests gently
            on top of his inviting open palm at (514, 308))
           ============================================================ */}
        <g transform="translate(410, 26)">
          <g className={isOpening ? 'opening-groom-enter' : ''}>
            <g transform="scale(0.60)">
              <g className="rc25-groom-move">
                <g className="rc25-groom-breath">
                  {/* Main groom silhouette (navy sherwani, ivory churidar, shoes, face) */}
                  <image
                    href={groomBase}
                    x="0"
                    y="0"
                    width="896"
                    height="1200"
                    preserveAspectRatio="xMidYMid meet"
                  />

                  {/* Subtle dark-navy elbow backing circle so sleeve rotation stays seamless */}
                  <circle cx="318" cy="452" r="24" fill="#182236" />

                  {/* Articulated inviting right arm & open palm */}
                  <g className="rc25-groom-arm">
                    <image
                      href={groomArmRight}
                      x="0"
                      y="0"
                      width="896"
                      height="1200"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>

                  {/* Pixel-matched natural blinking eyelids (far eye + closer eye) */}
                  <g aria-hidden="true">
                    <g className="rc25-blink-groom-l">
                      <rect
                        x="391"
                        y="165"
                        width="21"
                        height="15"
                        rx="6"
                        fill={`url(#${id('lid-groom')})`}
                      />
                      <path
                        d="M392 178 Q401.5 181 411 178"
                        fill="none"
                        stroke="#231612"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>
                    <g className="rc25-blink-groom-r">
                      <rect
                        x="423"
                        y="163"
                        width="27"
                        height="15"
                        rx="6"
                        fill={`url(#${id('lid-groom')})`}
                      />
                      <path
                        d="M424 176 Q436.5 179.5 449 175.5"
                        fill="none"
                        stroke="#231612"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>

        {/* ============================================================
            BRIDE — SULEKHA (Layered with independent billowing sheer
            bridal veil, breathing silk lehenga, articulated reaching arm,
            and natural blinking eyelids)
           ============================================================ */}
        <g transform="translate(86, 66)">
          <g className={isOpening ? 'opening-bride-enter' : ''}>
            <g transform="scale(0.56)">
              <g className="rc25-bride-move">
                {/* Soft sunlit sheer secondary veil shimmer drifting gently behind crown */}
                <g className="rc25-veil-echo" opacity="0.46">
                  <g transform="translate(-286, -26)">
                    <image
                      href={veilCutout}
                      x="0"
                      y="0"
                      width="896"
                      height="1200"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                </g>

                {/* Primary billowing blush-ivory bridal veil anchored behind hijab crown */}
                <g className="rc25-veil-main">
                  <g transform="translate(-267, -34)">
                    <image
                      href={veilCutout}
                      x="0"
                      y="0"
                      width="896"
                      height="1200"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                </g>

                <g className="rc25-bride-breath">
                  {/* Main bride silhouette (maroon lehenga, gold zari, hijab, jewelry, right hand) */}
                  <image
                    href={brideBase}
                    x="0"
                    y="0"
                    width="896"
                    height="1200"
                    preserveAspectRatio="xMidYMid meet"
                  />

                  {/* Subtle dark-maroon elbow backing circle so sleeve rotation stays seamless */}
                  <circle cx="575" cy="412" r="22" fill="#521017" />

                  {/* Articulated reaching left arm with henna & gold bangles */}
                  <g className="rc25-bride-arm">
                    <image
                      href={brideArmLeft}
                      x="0"
                      y="0"
                      width="896"
                      height="1200"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>

                  {/* Pixel-matched natural blinking eyelids (closer eye + far eye) */}
                  <g aria-hidden="true">
                    <g className="rc25-blink-bride-l">
                      <rect
                        x="443"
                        y="144"
                        width="38"
                        height="17"
                        rx="7"
                        fill={`url(#${id('lid-bride')})`}
                      />
                      <path
                        d="M444 157.5 Q462 162 479 156.5"
                        fill="none"
                        stroke="#251512"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>
                    <g className="rc25-blink-bride-r">
                      <rect
                        x="495"
                        y="144"
                        width="24"
                        height="17"
                        rx="6"
                        fill={`url(#${id('lid-bride')})`}
                      />
                      <path
                        d="M496 157.5 Q507 161 518 156.5"
                        fill="none"
                        stroke="#251512"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>

        {/* Warm champagne-gold sunlit glow blooming right where their hands meet (514, 308) */}
        <g transform="translate(514, 308)" aria-hidden="true">
          <circle className="rc-hands-glow" cx="0" cy="0" r="68" fill={`url(#${id('hand-glow')})`} />
        </g>

        {/* Delicate floating champagne-gold & blush hearts rising softly when hands clasp */}
        <g aria-hidden="true">
          <g transform="translate(474, 118) scale(1.25)">
            <g className="rc-heart-1">
              <path
                d="M0 5 C0 -3, -10 -3, -10 5 C-10 11, 0 16, 0 19 C0 16, 10 11, 10 5 C10 -3, 0 -3, 0 5 Z"
                fill="#dfa0af"
              />
            </g>
          </g>
          <g transform="translate(534, 104) scale(1.05)">
            <g className="rc-heart-2">
              <path
                d="M0 5 C0 -3, -10 -3, -10 5 C-10 11, 0 16, 0 19 C0 16, 10 11, 10 5 C10 -3, 0 -3, 0 5 Z"
                fill="#d4ae60"
              />
            </g>
          </g>
          <g transform="translate(504, 86) scale(0.88)">
            <g className="rc-heart-3">
              <path
                d="M0 5 C0 -3, -10 -3, -10 5 C-10 11, 0 16, 0 19 C0 16, 10 11, 10 5 C10 -3, 0 -3, 0 5 Z"
                fill="#eab2bf"
              />
            </g>
          </g>
        </g>

        {/* Soft painted foreground cloud pillows grounding below the gown hem & mojari shoes */}
        <g aria-hidden="true" opacity="0.9">
          <ellipse cx="240" cy="752" rx="195" ry="38" fill={`url(#${id('cloud-puff')})`} />
          <ellipse cx="458" cy="756" rx="230" ry="40" fill={`url(#${id('cloud-puff')})`} />
          <ellipse cx="690" cy="754" rx="220" ry="40" fill={`url(#${id('cloud-puff')})`} />
          <ellipse cx="830" cy="750" rx="165" ry="34" fill={`url(#${id('cloud-puff')})`} />
          {/* Delicate blush & ivory blossoms framing outside the shoes & gown hem */}
          <g transform="translate(134, 736)">
            <circle r="13.5" fill="#fffaf4" stroke="#dbcbbe" strokeWidth="1" />
            <circle r="5.2" fill="#f1d3da" />
          </g>
          <g transform="translate(164, 746)">
            <circle r="9.2" fill="#f6dde3" stroke="#d8aeb8" strokeWidth="0.9" />
          </g>
          <g transform="translate(866, 738)">
            <circle r="13" fill="#fffaf4" stroke="#dbcbbe" strokeWidth="1" />
            <circle r="5.2" fill="#e9e0d1" />
          </g>
          <g transform="translate(836, 747)">
            <circle r="9.2" fill="#e2effa" stroke="#bed2e5" strokeWidth="0.9" />
          </g>
        </g>
      </svg>
    </div>
  );
}
