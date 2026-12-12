import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Download, Shuffle, X } from 'lucide-react';
import {
  HEARTFELT_QUOTES,
  HERO_SHOWCASE_ITEMS,
  RAVI_FULL_NAME,
  RAVI_LOGO_SRC,
} from '../data/raviContent';
import { FestiveCrestBanner } from './FestiveDecorations';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);
  return lines;
}

export function QuotesAndCardStudio() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [cardPhotoIdx, setCardPhotoIdx] = useState(0);
  const [cardMessage, setCardMessage] = useState(HEARTFELT_QUOTES[0].text);
  const [cardSender, setCardSender] = useState('With brotherhood & warmth');
  const [downloading, setDownloading] = useState(false);

  const featuredQuote = HEARTFELT_QUOTES[quoteIdx];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(`"${text}" — Happy Birthday, ${RAVI_FULL_NAME}!`);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // clipboard blocked
    }
  };

  const handleShuffle = () => {
    let next = Math.floor(Math.random() * HEARTFELT_QUOTES.length);
    if (next === quoteIdx) {
      next = (quoteIdx + 1) % HEARTFELT_QUOTES.length;
    }
    setQuoteIdx(next);
  };

  const openStudioWithQuote = (quoteText: string) => {
    setCardMessage(quoteText);
    setStudioOpen(true);
  };

  const handleDownloadCard = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Rich celebratory background
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
      bgGrad.addColorStop(0, '#1B0B17');
      bgGrad.addColorStop(1, '#2B1022');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1350);

      // Subtle golden border frame
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, 996, 1266);

      // Load chosen photo of Ravi (including AI festive editions!)
      const selectedPhoto = HERO_SHOWCASE_ITEMS[cardPhotoIdx];
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const boxX = 96;
          const boxY = 96;
          const boxW = 888;
          const boxH = 620;
          const imgRatio = img.width / img.height;
          const boxRatio = boxW / boxH;

          let sx = 0;
          let sy = 0;
          let sw = img.width;
          let sh = img.height;

          if (imgRatio > boxRatio) {
            sw = img.height * boxRatio;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / boxRatio;
            sy = Math.min(img.height - sh, img.height * 0.08);
          }

          ctx.save();
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, boxH, 24);
          ctx.clip();
          ctx.drawImage(img, sx, sy, sw, sh, boxX, boxY, boxW, boxH);
          ctx.restore();
          resolve();
        };
        img.onerror = () => resolve();
        img.src = selectedPhoto.src;
      });

      // Stamp Ravi's circular AI Birthday Logo seal at bottom-right of photo
      await new Promise<void>((resolve) => {
        const logoImg = new Image();
        logoImg.crossOrigin = 'anonymous';
        logoImg.onload = () => {
          const r = 64;
          const cx = 924;
          const cy = 656;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
          ctx.fillStyle = '#F59E0B';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(logoImg, cx - r, cy - r, r * 2, r * 2);
          ctx.restore();
          resolve();
        };
        logoImg.onerror = () => resolve();
        logoImg.src = RAVI_LOGO_SRC;
      });

      // Header text
      ctx.fillStyle = '#FDE047';
      ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HAPPY BIRTHDAY', 540, 790);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 56px Georgia, serif';
      ctx.fillText(RAVI_FULL_NAME, 540, 862);

      // Heartfelt Quote
      ctx.fillStyle = '#F4F4F5';
      ctx.font = 'italic 32px Georgia, serif';
      const lines = wrapCanvasText(ctx, `“${cardMessage.trim()}”`, 860).slice(0, 6);
      lines.forEach((line, i) => {
        ctx.fillText(line, 540, 945 + i * 48);
      });

      // Footer signature
      ctx.fillStyle = '#FBBF24';
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`— ${cardSender.trim() || 'Your Friends'}`, 540, 1255);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `happy-birthday-ravi-card.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section id="quotes" className="py-16 sm:py-24 bg-white border-y border-[#F1E4CD] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FestiveCrestBanner
          eyebrow="Dedicated to the Birthday Boy · Custom Emblem"
          heading="Words Written Straight From the Heart"
          subtext="Every quote below celebrates the loyalty, warmth, and friendship Ravi brings into our lives — copy your favorite or turn it into a shareable birthday poster."
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#E11D48] mb-2">
              Heartfelt Wishes · Birthday Dedications
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B]"
              style={{ textWrap: 'balance' }}
            >
              Quotes That Touch the Heart
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openStudioWithQuote(featuredQuote.text)}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#E11D48] to-[#F43F5E] rounded-xl hover:from-[#BE123C] hover:to-[#E11D48] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <Download className="w-4 h-4 text-[#FDE047]" />
            Create Downloadable Birthday Card
          </button>
        </div>

        {/* Featured Oversized Editorial Quote */}
        <div className="rounded-3xl bg-gradient-to-br from-[#FFFBF2] via-[#FFF7ED] to-[#FFF1F2] border-2 border-[#F59E0B]/35 p-8 sm:p-12 lg:p-14 mb-10">
          <p className="text-xs sm:text-sm font-medium text-[#E11D48] mb-5">
            {featuredQuote.theme} · {featuredQuote.subtitle}
          </p>

          <blockquote
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#18181B] leading-[1.32] max-w-4xl mb-8"
            style={{ textWrap: 'balance' }}
          >
            &ldquo;{featuredQuote.text}&rdquo;
          </blockquote>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E7E5E0]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous quote"
                onClick={() =>
                  setQuoteIdx((prev) => (prev - 1 + HEARTFELT_QUOTES.length) % HEARTFELT_QUOTES.length)
                }
                className="w-10 h-10 rounded-xl border border-[#E7E5E0] bg-white text-[#18181B] hover:bg-[#F0EFEA] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next quote"
                onClick={() => setQuoteIdx((prev) => (prev + 1) % HEARTFELT_QUOTES.length)}
                className="w-10 h-10 rounded-xl border border-[#E7E5E0] bg-white text-[#18181B] hover:bg-[#F0EFEA] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl border border-[#E7E5E0] bg-white text-xs font-semibold text-[#18181B] hover:bg-[#F0EFEA] transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Shuffle
              </button>
              <span className="ml-2 font-mono tabular-nums text-xs text-[#52525B]">
                {quoteIdx + 1} / {HEARTFELT_QUOTES.length}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(featuredQuote.id, featuredQuote.text)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E7E5E0] rounded-xl hover:bg-[#F0EFEA] transition-colors cursor-pointer"
              >
                {copiedId === featuredQuote.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#059669]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Quote
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => openStudioWithQuote(featuredQuote.text)}
                className="text-xs font-semibold text-[#E11D48] hover:underline cursor-pointer whitespace-nowrap"
              >
                Turn into PNG Card
              </button>
            </div>
          </div>
        </div>

        {/* Clean 2-Column All Heartfelt Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HEARTFELT_QUOTES.map((quote, idx) => (
            <article
              key={quote.id}
              className="rounded-2xl border border-[#E7E5E0] bg-[#FAFAF8]/60 p-6 flex flex-col justify-between hover:border-[#D4D2CA] transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-[#71717A] mb-3">
                  {String(idx + 1).padStart(2, '0')} · {quote.theme}
                </p>
                <p className="font-display text-lg text-[#18181B] leading-relaxed mb-5">
                  &ldquo;{quote.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E7E5E0]/80 text-xs">
                <span className="text-[#52525B]">{quote.subtitle}</span>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(quote.id, quote.text)}
                    className="font-semibold text-[#18181B] hover:text-[#E11D48] transition-colors cursor-pointer"
                  >
                    {copiedId === quote.id ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openStudioWithQuote(quote.text)}
                    className="font-semibold text-[#B45309] hover:text-[#92400E] transition-colors cursor-pointer"
                  >
                    Make Card
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Shareable PNG Birthday Card Creator Modal */}
      {studioOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create Downloadable Birthday Card"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setStudioOpen(false)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#E7E5E0] flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#18181B]">
                  Birthday Card Studio
                </h3>
                <p className="text-xs text-[#52525B] mt-0.5">
                  Download a 1080×1350 celebratory PNG card to share on WhatsApp or Instagram
                </p>
              </div>
              <button
                type="button"
                aria-label="Close card studio"
                onClick={() => setStudioOpen(false)}
                className="w-10 h-10 rounded-xl hover:bg-[#F4F3EF] flex items-center justify-center text-[#18181B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Live Mini Preview */}
              <div className="md:col-span-5">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-b from-[#1B0B17] to-[#2B1022] p-4 border-2 border-[#F59E0B] flex flex-col justify-between text-center">
                  <div className="relative h-[52%] rounded-xl overflow-hidden bg-black">
                    <img
                      src={HERO_SHOWCASE_ITEMS[cardPhotoIdx].src}
                      alt={HERO_SHOWCASE_ITEMS[cardPhotoIdx].title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${HERO_SHOWCASE_ITEMS[cardPhotoIdx].objectPosition}`}
                    />
                    <img
                      src={RAVI_LOGO_SRC}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="absolute bottom-2 right-2 w-10 h-10 rounded-full object-cover ring-2 ring-[#F59E0B]"
                    />
                  </div>
                  <div className="py-2">
                    <p className="text-[10px] font-semibold tracking-widest text-[#FDE047]">
                      HAPPY BIRTHDAY
                    </p>
                    <p className="font-display text-base font-bold text-white mt-0.5">
                      {RAVI_FULL_NAME}
                    </p>
                    <p className="font-display italic text-[11px] text-[#E4E4E7] leading-snug mt-2 line-clamp-4">
                      &ldquo;{cardMessage}&rdquo;
                    </p>
                    <p className="text-[10px] font-semibold text-[#FBBF24] mt-2">
                      — {cardSender || 'Your Friends'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Controls */}
              <div className="md:col-span-7 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#18181B] mb-2">
                      Choose Ravi&apos;s Photo
                    </label>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {HERO_SHOWCASE_ITEMS.map((p, i) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setCardPhotoIdx(i)}
                          className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 cursor-pointer ${
                            i === cardPhotoIdx ? 'ring-2 ring-[#E11D48]' : 'opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={p.src}
                            alt={p.title}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${p.objectPosition}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="card-quote-input"
                      className="block text-xs font-semibold text-[#18181B] mb-1.5"
                    >
                      Heartfelt Message
                    </label>
                    <textarea
                      id="card-quote-input"
                      rows={4}
                      maxLength={280}
                      value={cardMessage}
                      onChange={(e) => setCardMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#E7E5E0] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="card-sender-input"
                      className="block text-xs font-semibold text-[#18181B] mb-1.5"
                    >
                      Signed By
                    </label>
                    <input
                      id="card-sender-input"
                      type="text"
                      maxLength={60}
                      value={cardSender}
                      onChange={(e) => setCardSender(e.target.value)}
                      className="w-full rounded-xl border border-[#E7E5E0] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#E11D48]"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={downloading || !cardMessage.trim()}
                  onClick={handleDownloadCard}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#E11D48] rounded-xl hover:bg-[#BE123C] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {downloading ? 'Generating High-Res Card...' : 'Download PNG Birthday Card'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
