import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Cake, Check, Music, PartyPopper, Share2 } from 'lucide-react';
import {
  GARLAND_DIVIDER_SRC,
  HERO_SHOWCASE_ITEMS,
  RAVI_FULL_NAME,
  RAVI_LOGO_SRC,
} from '../data/raviContent';
import { audioEngine } from '../utils/birthdayAudio';
import { InteractivePartyBalloons, TopBuntingCanopy } from './FestiveDecorations';

interface HeroCountdownProps {
  onJumpToCake: () => void;
  onJumpToMusic: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayNow: boolean;
}

function getDec14Target(): Date {
  const now = new Date();
  const year = now.getFullYear();
  const dec14ThisYear = new Date(year, 11, 14, 0, 0, 0, 0); // Month 11 = December
  const dec15ThisYear = new Date(year, 11, 15, 0, 0, 0, 0);
  if (now >= dec15ThisYear) {
    return new Date(year + 1, 11, 14, 0, 0, 0, 0);
  }
  return dec14ThisYear;
}

function calculateRemaining(target: Date): TimeRemaining {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isBirthdayNow: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isBirthdayNow: false };
}

export function HeroCountdown({ onJumpToCake, onJumpToMusic }: HeroCountdownProps) {
  const targetDate = useMemo(() => getDec14Target(), []);
  const [remaining, setRemaining] = useState<TimeRemaining>(() => calculateRemaining(targetDate));
  const [previewMidnight, setPreviewMidnight] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  const formattedBirthdayDate = useMemo(() => {
    return targetDate.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [targetDate]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const launchConfettiBurst = () => {
    audioEngine.playCelebrationFanfare();
    const colors = ['#E11D48', '#F59E0B', '#FDE047', '#10B981', '#2563EB', '#EC4899'];
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.58 },
      colors,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.08, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.92, y: 0.65 },
        colors,
      });
    }, 200);
  };

  const handleToggleMidnightPreview = () => {
    const next = !previewMidnight;
    setPreviewMidnight(next);
    if (next) {
      launchConfettiBurst();
    }
  };

  const handleSharePage = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const activePhoto = HERO_SHOWCASE_ITEMS[activePhotoIndex];
  const isCelebratingNow = previewMidnight || remaining.isBirthdayNow;
  const pad = (val: number) => String(val).padStart(2, '0');

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#1F0B18] via-[#2B1022] to-[#FFFBF2] pb-12 sm:pb-16"
    >
      {/* Atmospheric Festive Garland Canopy Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden">
        <img
          src={GARLAND_DIVIDER_SRC}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B0914]/55 via-[#250C1C]/75 to-[#FFFBF2]" />
      </div>

      {/* Colorful Draped Party Bunting & Twinkling Fairy Lights */}
      <div className="relative z-20">
        <TopBuntingCanopy dark />
      </div>

      {/* Interactive Poppable Floating Balloons on Desktop Flanks */}
      <InteractivePartyBalloons />

      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 pt-3 sm:pt-6">
        {/* Split-Screen Grand Birthday Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
          {/* Left Column: Festive Royal Emblem + Celebration Headline */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#1A0C16]/88 backdrop-blur-md border border-[#F59E0B]/35 rounded-3xl p-7 sm:p-10 lg:p-11 text-white shadow-[0_24px_60px_rgba(24,10,20,0.38)]">
            <div>
              {/* Custom AI Birthday Boy Crest Lockup */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-[#F59E0B] via-[#FDE047] to-[#E11D48] shrink-0 shadow-[0_0_24px_rgba(245,158,11,0.45)]">
                  <img
                    src={RAVI_LOGO_SRC}
                    alt={`Custom AI Birthday Crest of ${RAVI_FULL_NAME}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#FDE047]">
                    {isCelebratingNow
                      ? `Midnight Celebration Live · ${formattedBirthdayDate}`
                      : `Grand Birthday Countdown · ${formattedBirthdayDate}`}
                  </p>
                  <p className="text-xs text-[#F4D5DF] mt-1">
                    Official Birthday Celebration Page · Click any floating balloon to pop it!
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-white leading-[1.06] mb-5"
                style={{
                  fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Happy Birthday,{' '}
                <span className="bg-gradient-to-r from-[#FDE047] via-[#FBBF24] to-[#FB7185] bg-clip-text text-transparent">
                  {RAVI_FULL_NAME}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#F3E7EC] leading-relaxed max-w-[56ch] mb-8">
                The lights are up, the garlands are hung, and the countdown to December 14 has
                begun! Step into a birthday celebration crafted just for you — with your favorite
                photos, cherished memories, music, heartfelt quotes, a virtual cake, and live wishes
                from friends.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3 mb-7">
                <button
                  type="button"
                  onClick={onJumpToCake}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#E11D48] to-[#F43F5E] rounded-xl hover:from-[#BE123C] hover:to-[#E11D48] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_24px_rgba(225,29,72,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
                >
                  <Cake className="w-4 h-4" />
                  Cut the Birthday Cake
                </button>

                <button
                  type="button"
                  onClick={launchConfettiBurst}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#18181B] bg-gradient-to-r from-[#FDE047] to-[#F59E0B] rounded-xl hover:from-[#FEF08A] hover:to-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
                >
                  <PartyPopper className="w-4 h-4" />
                  Fireworks &amp; Confetti
                </button>

                <button
                  type="button"
                  onClick={onJumpToMusic}
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium text-[#FDE68A] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Music className="w-4 h-4" />
                  Play Birthday Mix
                </button>
              </div>

              <div className="pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#E5D3DC]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-semibold text-[#FDE047]">6 Original Photos</span>
                  <span aria-hidden="true">·</span>
                  <span>Virtual Cake &amp; Music</span>
                  <span aria-hidden="true">·</span>
                  <span>Live Friend Guestbook</span>
                </div>

                <button
                  type="button"
                  onClick={handleSharePage}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE047] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#34D399]" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      Share Party Link
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: AI-Generated Festive Birthday Boy Showcase Frame */}
          <div className="lg:col-span-5 flex flex-col bg-[#160B13] rounded-3xl overflow-hidden border-2 border-[#F59E0B]/50 shadow-[0_24px_60px_rgba(24,10,20,0.45)] min-h-[440px] lg:min-h-0">
            <div className="relative flex-1 min-h-[360px] overflow-hidden">
              {!imgError[activePhoto.id] ? (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError((prev) => ({ ...prev, [activePhoto.id]: true }))}
                  className={`w-full h-full object-cover ${activePhoto.objectPosition} transition-transform duration-500`}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#2B1022] to-[#121318] flex items-center justify-center p-8 text-center">
                  <span className="font-display text-2xl text-white">{activePhoto.title}</span>
                </div>
              )}

              {/* Measured Scrim for WCAG AA Legibility */}
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/88 via-black/48 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs text-[#FDE047] font-semibold mb-1">{activePhoto.moment}</p>
                <p className="font-display text-xl font-semibold tracking-wide">
                  {activePhoto.title}
                </p>
              </div>
            </div>

            {/* Interactive Portrait Switcher (AI Birthday Editions + Original Photos) */}
            <div className="p-3 bg-[#1B0D16] border-t border-[#F59E0B]/25 flex items-center gap-2 overflow-x-auto">
              {HERO_SHOWCASE_ITEMS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  aria-label={`View portrait: ${photo.title}`}
                  onClick={() => setActivePhotoIndex(index)}
                  className={`relative w-12 h-12 rounded-xl overflow-hidden shrink-0 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDE047] ${
                    index === activePhotoIndex
                      ? 'ring-2 ring-[#FDE047] opacity-100 scale-105'
                      : 'opacity-60 hover:opacity-95'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${photo.objectPosition}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Glowing Party Countdown Marquee Strip */}
        <div
          id="countdown"
          className="mt-8 relative bg-white border-2 border-[#F59E0B]/45 rounded-3xl p-6 sm:p-8 shadow-[0_16px_44px_rgba(180,83,9,0.12)] scroll-mt-24 overflow-hidden"
        >
          {/* Decorative Top Festive Ribbon Accent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#E11D48] via-[#F59E0B] via-50% to-[#2563EB]"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F3E8D6]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18181B]">
                {isCelebratingNow
                  ? 'Happy Birthday, Ravi Kumar Chaursiya!'
                  : 'Countdown to Birthday Midnight'}
              </h2>
              <p className="text-sm text-[#52525B] mt-1">
                {isCelebratingNow
                  ? 'The clock struck midnight — pop balloons, cut the cake, and celebrate all day!'
                  : `Every second brings us closer to ${formattedBirthdayDate} at 12:00 AM`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleMidnightPreview}
              className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                previewMidnight
                  ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]'
                  : 'bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412] hover:bg-[#FFEDD5]'
              }`}
            >
              {previewMidnight ? 'Back to Live Countdown' : 'Preview Midnight Fireworks'}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6">
            {[
              {
                label: 'Days',
                value: isCelebratingNow ? '00' : pad(remaining.days),
                style: 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]',
              },
              {
                label: 'Hours',
                value: isCelebratingNow ? '00' : pad(remaining.hours),
                style: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
              },
              {
                label: 'Minutes',
                value: isCelebratingNow ? '00' : pad(remaining.minutes),
                style: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]',
              },
              {
                label: 'Seconds',
                value: isCelebratingNow ? '00' : pad(remaining.seconds),
                style: 'bg-[#FDF2F8] border-[#FBCFE8] text-[#BE185D]',
              },
            ].map((unit) => (
              <div
                key={unit.label}
                className={`rounded-2xl border p-5 sm:p-6 text-center transition-colors ${
                  isCelebratingNow ? 'bg-[#FEF9C3] border-[#F59E0B] text-[#92400E]' : unit.style
                }`}
              >
                <div className="font-mono tabular-nums text-4xl sm:text-5xl font-semibold tracking-tight">
                  {unit.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#52525B] mt-2">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Celebratory Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-12 border-y border-[#F59E0B]/35 bg-[#1B0D16] py-3.5 overflow-hidden select-none text-[#FDE68A]"
      >
        <div className="flex w-max animate-marquee text-sm font-medium">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span className="font-display text-white">Happy Birthday Ravi Kumar Chaursiya</span>
              <span className="text-[#FB7185]">★</span>
              <span>December 14 Celebration</span>
              <span className="text-[#F59E0B]">★</span>
              <span>Lights, Garlands &amp; Confetti</span>
              <span className="text-[#34D399]">★</span>
              <span className="text-[#FDE047]">Wishing You Health, Joy &amp; Success</span>
              <span className="text-[#60A5FA]">★</span>
              <span>Cut the Virtual Cake &amp; Sign the Guestbook</span>
              <span className="text-[#F472B6]">★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
