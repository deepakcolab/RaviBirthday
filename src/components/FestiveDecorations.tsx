import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { GARLAND_DIVIDER_SRC, RAVI_FULL_NAME, RAVI_LOGO_SRC } from '../data/raviContent';
import { audioEngine } from '../utils/birthdayAudio';

const BUNTING_COLORS = [
  '#E11D48',
  '#F59E0B',
  '#2563EB',
  '#10B981',
  '#EC4899',
  '#FACC15',
  '#8B5CF6',
  '#F97316',
];

const BULB_COLORS = ['#FDE047', '#FBBF24', '#FB7185', '#60A5FA', '#34D399', '#FDE047'];

/**
 * Draped celebratory triangular party flags & twinkling warm fairy lights
 * rendered seamlessly across the top of the page or festive stages.
 */
export function TopBuntingCanopy({ dark = false }: { dark?: boolean }) {
  const flagCount = 22;
  const flagWidth = 100 / flagCount;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 1200 76"
        preserveAspectRatio="none"
        className="w-full h-11 sm:h-14 block"
      >
        {/* Left & Right Draped Garland Cords */}
        <path
          d="M0 6 Q300 42 600 10 Q900 42 1200 6"
          fill="none"
          stroke={dark ? '#F59E0B' : '#B45309'}
          strokeWidth="2.2"
          opacity="0.7"
        />

        {/* Colorful Triangular Bunting Pennants */}
        {Array.from({ length: flagCount }).map((_, idx) => {
          const x1 = (idx * 1200) / flagCount;
          const x2 = ((idx + 1) * 1200) / flagCount;
          const midX = (x1 + x2) / 2;
          // Follow gentle dual-arch curve
          const norm = ((midX % 600) / 600) * Math.PI;
          const topY = 6 + Math.sin(norm) * 20;
          const tipY = topY + 38;
          const color = BUNTING_COLORS[idx % BUNTING_COLORS.length];

          return (
            <g
              key={idx}
              className="animate-bunting"
              style={{ animationDelay: `${(idx % 6) * 0.25}s` }}
            >
              <polygon
                points={`${x1 + 3},${topY - 2} ${x2 - 3},${topY - 2} ${midX},${tipY}`}
                fill={color}
                opacity="0.93"
              />
              {/* Subtle gold trim dot on each flag */}
              <circle cx={midX} cy={topY + 14} r="2.6" fill="#FEF08A" opacity="0.85" />
            </g>
          );
        })}

        {/* Twinkling Fairy Light Bulbs Along the Cord */}
        {Array.from({ length: 18 }).map((_, idx) => {
          const cx = 32 + idx * 66;
          const norm = ((cx % 600) / 600) * Math.PI;
          const cy = 9 + Math.sin(norm) * 20;
          const bulbColor = BULB_COLORS[idx % BULB_COLORS.length];
          return (
            <g
              key={`bulb-${idx}`}
              className="animate-twinkle"
              style={{ animationDelay: `${idx * 0.18}s` }}
            >
              <circle cx={cx} cy={cy} r="9" fill={bulbColor} opacity="0.22" />
              <circle cx={cx} cy={cy} r="3.8" fill={bulbColor} />
            </g>
          );
        })}
      </svg>
      <span className="sr-only">{flagWidth}</span>
    </div>
  );
}

/**
 * Delicate warm golden fairy-light string divider between celebration sections.
 */
export function FairyLightDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div aria-hidden="true" className="w-full overflow-hidden pointer-events-none select-none py-1">
      <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="w-full h-9 block">
        <path
          d="M0 10 Q150 32 300 10 T600 10 T900 10 T1200 10"
          fill="none"
          stroke={dark ? '#F59E0B' : '#D97706'}
          strokeWidth="1.6"
          opacity="0.5"
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const cx = 25 + i * 50;
          const cy = 10 + Math.abs(Math.sin((cx / 300) * Math.PI)) * 18;
          const color = i % 3 === 0 ? '#FDE047' : i % 3 === 1 ? '#FB7185' : '#F59E0B';
          return (
            <g
              key={i}
              className="animate-twinkle"
              style={{ animationDelay: `${(i % 7) * 0.25}s` }}
            >
              <circle cx={cx} cy={cy + 3} r="8" fill={color} opacity="0.22" />
              <ellipse cx={cx} cy={cy + 3} rx="3.2" ry="4.6" fill={color} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface BalloonConfig {
  id: string;
  color: string;
  highlight: string;
  left: string;
  top: string;
  size: number;
  delay: string;
  message: string;
}

const HERO_BALLOONS: BalloonConfig[] = [
  {
    id: 'b1',
    color: '#E11D48',
    highlight: '#FDA4AF',
    left: '2%',
    top: '14%',
    size: 56,
    delay: '0s',
    message: 'Happy Birthday Ravi!',
  },
  {
    id: 'b2',
    color: '#F59E0B',
    highlight: '#FEF08A',
    left: '6%',
    top: '56%',
    size: 48,
    delay: '1.1s',
    message: 'Wishing you endless joy!',
  },
  {
    id: 'b3',
    color: '#2563EB',
    highlight: '#93C5FD',
    left: '92%',
    top: '18%',
    size: 54,
    delay: '0.6s',
    message: 'Cheers to brotherhood!',
  },
  {
    id: 'b4',
    color: '#EC4899',
    highlight: '#F9A8D4',
    left: '89%',
    top: '62%',
    size: 46,
    delay: '1.7s',
    message: 'Best year ahead, Ravi!',
  },
];

/**
 * Interactive floating party balloons flanking the celebration hero.
 * Clicking any balloon pops it with a playful sound & confetti burst!
 */
export function InteractivePartyBalloons() {
  const [popped, setPopped] = useState<Record<string, boolean>>({});
  const [popToast, setPopToast] = useState<string | null>(null);

  const handlePop = (balloon: BalloonConfig, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    audioEngine.playBalloonPopSound();
    confetti({
      particleCount: 38,
      spread: 60,
      origin: { x: originX, y: originY },
      colors: [balloon.color, '#FDE047', '#FFFFFF', '#F59E0B'],
    });

    setPopped((prev) => ({ ...prev, [balloon.id]: true }));
    setPopToast(balloon.message);

    window.setTimeout(() => {
      setPopToast((current) => (current === balloon.message ? null : current));
    }, 2400);

    // Respawn balloon smoothly after 5 seconds so visitors can keep playing
    window.setTimeout(() => {
      setPopped((prev) => ({ ...prev, [balloon.id]: false }));
    }, 5200);
  };

  return (
    <>
      <div className="hidden xl:block pointer-events-none absolute inset-0 overflow-hidden z-10">
        {HERO_BALLOONS.map((b) => {
          if (popped[b.id]) return null;
          return (
            <button
              key={b.id}
              type="button"
              title="Pop this birthday balloon!"
              aria-label={`Pop birthday balloon: ${b.message}`}
              onClick={(e) => handlePop(b, e)}
              style={{
                left: b.left,
                top: b.top,
                animationDelay: b.delay,
              }}
              className="pointer-events-auto absolute animate-balloon cursor-pointer transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#FDE047] rounded-full"
            >
              <svg
                width={b.size}
                height={b.size * 1.9}
                viewBox="0 0 64 122"
                className="drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)]"
              >
                {/* Curling Balloon String */}
                <path
                  d="M32 68 Q26 84 34 96 Q38 106 30 120"
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="1.6"
                  opacity="0.75"
                />
                {/* Balloon Body */}
                <ellipse cx="32" cy="34" rx="26" ry="31" fill={b.color} />
                {/* Knot */}
                <polygon points="28,64 36,64 32,70" fill={b.color} />
                {/* Soft Specular Highlight */}
                <ellipse
                  cx="22"
                  cy="22"
                  rx="6"
                  ry="11"
                  transform="rotate(-18 22 22)"
                  fill={b.highlight}
                  opacity="0.5"
                />
              </svg>
            </button>
          );
        })}
      </div>

      {popToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#18181B] text-[#FDE047] border border-[#F59E0B]/50 rounded-2xl px-4 py-3 text-sm font-semibold shadow-xl"
        >
          {popToast}
        </div>
      )}
    </>
  );
}

/**
 * Grand celebratory banner featuring the AI marigold/bunting arch and Ravi's custom AI birthday emblem logo.
 */
export function FestiveCrestBanner({
  eyebrow,
  heading,
  subtext,
}: {
  eyebrow: string;
  heading: string;
  subtext: string;
}) {
  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#F59E0B]/35 bg-[#2A0E1B] mb-12">
      <img
        src={GARLAND_DIVIDER_SRC}
        alt="Festive marigold garlands, colorful birthday bunting, and fairy lights"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-top opacity-65"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A0912]/90 via-[#240B18]/78 to-[#1A0912]/90" />

      <div className="relative px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-[#F59E0B] via-[#FDE047] to-[#E11D48] shrink-0 shadow-[0_0_28px_rgba(245,158,11,0.45)]">
          <img
            src={RAVI_LOGO_SRC}
            alt={`Custom birthday crest logo of ${RAVI_FULL_NAME}`}
            referrerPolicy="no-referrer"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#FDE047] mb-1.5">{eyebrow}</p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug">
            {heading}
          </h3>
          <p className="text-sm sm:text-base text-[#F4E8EC] mt-2 leading-relaxed">{subtext}</p>
        </div>
      </div>
    </div>
  );
}
