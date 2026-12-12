import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles, UtensilsCrossed, Wind } from 'lucide-react';
import { RAVI_FULL_NAME } from '../data/raviContent';
import { audioEngine } from '../utils/birthdayAudio';
import { TopBuntingCanopy } from './FestiveDecorations';

interface Lantern {
  id: number;
  leftPercent: number;
  driftX: number;
  wishText: string;
}

const CANDLE_POSITIONS = [155, 190, 225, 260, 295];

const LANTERN_WISHES = [
  'Health & Happiness',
  'Endless Success',
  'True Brotherhood',
  'Peace & Joy',
  'Big Milestones',
  'Bright Days Ahead',
];

export function VirtualCakeSection() {
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [smokeCandles, setSmokeCandles] = useState<boolean[]>([false, false, false, false, false]);
  const [isSlicing, setIsSlicing] = useState(false);
  const [isCakeCut, setIsCakeCut] = useState(false);
  const [sliceCount, setSliceCount] = useState(0);
  const [lanterns, setLanterns] = useState<Lantern[]>([]);

  const anyLit = litCandles.some(Boolean);
  const litCount = litCandles.filter(Boolean).length;

  const extinguishSingleCandle = (idx: number) => {
    if (!litCandles[idx] || isCakeCut) return;
    audioEngine.playCandleBlowSound();
    setLitCandles((prev) => prev.map((v, i) => (i === idx ? false : v)));
    setSmokeCandles((prev) => prev.map((v, i) => (i === idx ? true : v)));
    window.setTimeout(() => {
      setSmokeCandles((prev) => prev.map((v, i) => (i === idx ? false : v)));
    }, 1700);
  };

  const blowOutAllCandles = () => {
    if (!anyLit) return;
    audioEngine.playCandleBlowSound();
    setLitCandles([false, false, false, false, false]);
    setSmokeCandles([true, true, true, true, true]);
    window.setTimeout(() => {
      setSmokeCandles([false, false, false, false, false]);
    }, 1700);
  };

  const handleCutCake = () => {
    if (isSlicing) return;
    if (anyLit) {
      blowOutAllCandles();
    }
    setIsSlicing(true);
    audioEngine.playCelebrationFanfare();

    window.setTimeout(() => {
      setIsCakeCut(true);
      setIsSlicing(false);
      setSliceCount((c) => c + 1);

      const colors = ['#F59E0B', '#E11D48', '#FDE047', '#FFFFFF', '#34D399', '#EC4899'];
      confetti({
        particleCount: 110,
        spread: 90,
        origin: { y: 0.56 },
        colors,
      });
      window.setTimeout(() => {
        confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0.1, y: 0.65 }, colors });
        confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 0.9, y: 0.65 }, colors });
      }, 220);
    }, 650);
  };

  const handleResetCake = () => {
    setIsCakeCut(false);
    setIsSlicing(false);
    setLitCandles([true, true, true, true, true]);
    setSmokeCandles([false, false, false, false, false]);
  };

  const handleReleaseLantern = () => {
    audioEngine.playLanternChime();
    const id = Date.now() + Math.floor(Math.random() * 1000);
    const leftPercent = 12 + Math.random() * 76;
    const driftX = (Math.random() - 0.5) * 90;
    const wishText = LANTERN_WISHES[Math.floor(Math.random() * LANTERN_WISHES.length)];

    setLanterns((prev) => [...prev.slice(-8), { id, leftPercent, driftX, wishText }]);
    window.setTimeout(() => {
      setLanterns((prev) => prev.filter((item) => item.id !== id));
    }, 6600);
  };

  return (
    <section
      id="cake"
      className="relative pb-16 sm:pb-24 bg-gradient-to-b from-[#1B0B17] via-[#170C18] to-[#121318] text-white overflow-hidden scroll-mt-16"
    >
      {/* Draped Colorful Birthday Bunting & Fairy Lights Above Cake Stage */}
      <TopBuntingCanopy dark />

      <div className="pt-8 sm:pt-12">
      {/* Floating Sky Lanterns Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {lanterns.map((lantern) => (
          <div
            key={lantern.id}
            style={{
              left: `${lantern.leftPercent}%`,
              bottom: '24px',
              ['--drift-x' as string]: `${lantern.driftX}px`,
            }}
            className="absolute animate-lantern flex flex-col items-center"
          >
            <div className="w-11 h-14 rounded-t-2xl rounded-b-lg bg-gradient-to-t from-[#F59E0B] via-[#FBBF24] to-[#FEF08A] shadow-[0_0_28px_rgba(251,191,36,0.65)] flex items-end justify-center pb-1.5">
              <div className="w-4 h-2 rounded-full bg-white/80" />
            </div>
            <span className="mt-1.5 text-[11px] font-medium text-[#FEF08A] whitespace-nowrap">
              {lantern.wishText}
            </span>
          </div>
        ))}
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive Ceremony Guide & Controls */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#FDE047] mb-3 tracking-wide">
              Virtual Birthday Ceremony · Interactive Stage
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Make a Wish &amp; Cut the Cake for Ravi
            </h2>
            <p className="text-base text-[#D4D4D8] leading-relaxed mb-8">
              {isCakeCut
                ? `The first golden slice is served for ${RAVI_FULL_NAME}! Send a glowing sky lantern into the night or relight the candles for another wish.`
                : anyLit
                  ? 'Tap any flickering candle flame directly to blow it out, or blow them all out together before slicing the birthday cake.'
                  : 'All candles are blown out and your wish is sealed. Now cut the birthday cake to celebrate!'}
            </p>

            {/* Step Status Summary (Clean Unboxed Typography) */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#A1A1AA] pb-6 mb-6 border-b border-[#27272A]">
              <span className={anyLit ? 'text-[#FDE047] font-semibold' : 'text-[#34D399]'}>
                {anyLit ? `${litCount} of 5 candles lit` : 'Candles blown out'}
              </span>
              <span aria-hidden="true">·</span>
              <span className={isCakeCut ? 'text-[#34D399] font-semibold' : 'text-[#A1A1AA]'}>
                {isCakeCut ? 'Cake sliced & served' : 'Ready to cut'}
              </span>
              {sliceCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-white">
                    {sliceCount} {sliceCount === 1 ? 'slice' : 'slices'} shared
                  </span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {!isCakeCut ? (
                <>
                  {anyLit && (
                    <button
                      type="button"
                      onClick={blowOutAllCandles}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18181B] bg-[#FDE047] rounded-xl hover:bg-[#FACC15] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Wind className="w-4 h-4" />
                      Blow Out Candles
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCutCake}
                    disabled={isSlicing}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E11D48] rounded-xl hover:bg-[#BE123C] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    {isSlicing ? 'Slicing Cake...' : 'Cut the Birthday Cake'}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleResetCake}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D48] rounded-xl hover:bg-[#BE123C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Relight &amp; Cut Again
                </button>
              )}

              <button
                type="button"
                onClick={handleReleaseLantern}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#27272A] border border-[#3F3F46] rounded-xl hover:bg-[#3F3F46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                Send Wish Lantern
              </button>
            </div>
          </div>

          {/* Right Column: Interactive SVG Cake Stage */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl bg-[#181920] border border-[#27272A] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[420px]">
              {/* Warm Ambient Candlelight Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 w-72 h-72 rounded-full transition-opacity duration-500"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251,191,36,0.22) 0%, rgba(225,29,72,0.08) 45%, transparent 72%)',
                  opacity: anyLit ? 1 : 0.25,
                }}
              />

              <svg
                viewBox="0 0 460 350"
                className="relative w-full max-w-[440px] h-auto select-none"
                role="img"
                aria-label={`Interactive birthday cake for ${RAVI_FULL_NAME}`}
              >
                <defs>
                  <linearGradient id="cakeGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="50%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <linearGradient id="cakeFrosting" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF7ED" />
                    <stop offset="100%" stopColor="#FED7AA" />
                  </linearGradient>
                  <linearGradient id="cakeChocolate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5C2D16" />
                    <stop offset="100%" stopColor="#3B1A0B" />
                  </linearGradient>
                  <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </linearGradient>
                  <linearGradient id="knifeBlade" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F4F4F5" />
                    <stop offset="100%" stopColor="#A1A1AA" />
                  </linearGradient>
                </defs>

                {/* Cake Stand */}
                <ellipse cx="225" cy="306" rx="160" ry="20" fill="#27272A" />
                <ellipse cx="225" cy="300" rx="154" ry="18" fill="#3F3F46" />
                <ellipse cx="225" cy="298" rx="146" ry="15" fill="#F4F3EF" />
                <rect x="206" y="314" width="38" height="20" rx="4" fill="#27272A" />
                <ellipse cx="225" cy="336" rx="68" ry="8" fill="#3F3F46" />

                {/* Bottom Tier */}
                <rect x="98" y="212" width="254" height="84" rx="18" fill="url(#cakeFrosting)" />
                {/* Berry Filling Stripe */}
                <rect x="98" y="250" width="254" height="11" fill="#E11D48" opacity="0.85" />
                {/* Chocolate Ganache Drips Bottom Tier */}
                <path
                  d="M98 228 Q115 244 132 228 Q148 250 166 228 Q184 242 200 228 Q218 252 238 228 Q256 244 274 228 Q294 248 312 228 Q332 242 352 228 L352 212 Q225 204 98 212 Z"
                  fill="url(#cakeChocolate)"
                />
                {/* Marigold Piping Pearls */}
                {[115, 145, 175, 205, 235, 265, 295, 325].map((cx) => (
                  <circle key={cx} cx={cx} cy="290" r="6" fill="url(#cakeGold)" />
                ))}

                {/* Top Tier */}
                <rect x="132" y="138" width="186" height="76" rx="16" fill="#FFFBEB" />
                <rect x="132" y="172" width="186" height="9" fill="#F59E0B" opacity="0.7" />
                <path
                  d="M132 152 Q148 168 164 152 Q180 174 198 152 Q216 166 234 152 Q252 172 270 152 Q288 166 318 152 L318 138 Q225 130 132 138 Z"
                  fill="#E11D48"
                />

                {/* Gold "RAVI" Cake Plaque */}
                <rect x="180" y="178" width="90" height="24" rx="12" fill="url(#cakeGold)" />
                <text
                  x="225"
                  y="194"
                  textAnchor="middle"
                  fill="#18181B"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="2.5"
                >
                  RAVI
                </text>

                {/* Cut Wedge Gap when Cake is Sliced */}
                {isCakeCut && (
                  <polygon
                    points="225,138 308,138 308,296 225,296"
                    fill="#181920"
                    opacity="0.92"
                  />
                )}

                {/* Candles */}
                {CANDLE_POSITIONS.map((x, idx) => {
                  const isLit = litCandles[idx];
                  const isSmoking = smokeCandles[idx];
                  const stripeColors = ['#E11D48', '#F59E0B', '#2563EB', '#10B981', '#E11D48'];
                  if (isCakeCut && x > 235) return null;

                  return (
                    <g
                      key={x}
                      onClick={() => extinguishSingleCandle(idx)}
                      className={isLit ? 'cursor-pointer' : ''}
                    >
                      {/* Candle Stick */}
                      <rect
                        x={x - 6}
                        y="94"
                        width="12"
                        height="46"
                        rx="4"
                        fill={stripeColors[idx]}
                      />
                      <rect
                        x={x - 6}
                        y="104"
                        width="12"
                        height="5"
                        fill="#FFFFFF"
                        opacity="0.45"
                      />
                      <rect
                        x={x - 6}
                        y="118"
                        width="12"
                        height="5"
                        fill="#FFFFFF"
                        opacity="0.45"
                      />
                      {/* Wick */}
                      <line x1={x} y1="94" x2={x} y2="86" stroke="#27272A" strokeWidth="2" />

                      {/* Flickering Flame */}
                      {isLit && (
                        <g className="animate-flame">
                          <circle cx={x} cy="75" r="15" fill="#FDE047" opacity="0.22" />
                          <path
                            d={`M${x} 58 C${x + 8} 70 ${x + 7} 82 ${x} 86 C${x - 7} 82 ${x - 8} 70 ${x} 58 Z`}
                            fill="url(#flameGrad)"
                          />
                        </g>
                      )}

                      {/* Rising Smoke */}
                      {isSmoking && (
                        <g className="animate-smoke">
                          <circle cx={x} cy="76" r="5" fill="#D4D4D8" opacity="0.55" />
                          <circle cx={x + 4} cy="64" r="7" fill="#A1A1AA" opacity="0.35" />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Animated Slicing Knife */}
                {isSlicing && (
                  <g
                    style={{
                      transform: 'translate(220px, 118px) rotate(-22deg)',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <path d="M0 0 L110 -12 L120 4 L0 12 Z" fill="url(#knifeBlade)" />
                    <rect x="110" y="-12" width="54" height="16" rx="6" fill="#B45309" />
                  </g>
                )}

                {/* Served Cake Slice on Golden Side Plate */}
                {isCakeCut && (
                  <g
                    style={{
                      transform: 'translate(332px, 212px)',
                      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <ellipse cx="48" cy="96" rx="54" ry="12" fill="#FDE047" opacity="0.9" />
                    <ellipse cx="48" cy="94" rx="46" ry="9" fill="#FFFFFF" />
                    {/* Multi-layered Slice */}
                    <polygon points="12,34 84,34 78,88 18,88" fill="#FFFBEB" />
                    <rect x="14" y="48" width="68" height="9" fill="#E11D48" />
                    <rect x="16" y="68" width="64" height="8" fill="#5C2D16" />
                    <path d="M12 34 L84 34 L72 22 L24 22 Z" fill="#E11D48" />
                    <circle cx="48" cy="20" r="6" fill="#F59E0B" />
                  </g>
                )}
              </svg>

              {/* Bottom Caption inside Stage */}
              <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-[#D4D4D8] text-center">
                {isCakeCut ? (
                  <span className="font-display text-base text-[#FDE047]">
                    Cheers to Ravi Kumar Chaursiya — may every wish come true!
                  </span>
                ) : anyLit ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#FBBF24]" />
                    Tip: Click any flame above to blow candles out one by one
                  </span>
                ) : (
                  <span>Candles are out — press Cut the Birthday Cake to celebrate</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
