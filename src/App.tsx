import { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowUp, Check, PartyPopper, Share2 } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TopBuntingCanopy } from './components/FestiveDecorations';
import { GuestbookSection } from './components/GuestbookSection';
import { HeroCountdown } from './components/HeroCountdown';
import { MemoriesGallery } from './components/MemoriesGallery';
import { MusicPlayerSection } from './components/MusicPlayerSection';
import { Navbar } from './components/Navbar';
import { QuotesAndCardStudio } from './components/QuotesAndCardStudio';
import { VirtualCakeSection } from './components/VirtualCakeSection';
import { RAVI_FULL_NAME, RAVI_LOGO_SRC } from './data/raviContent';
import { audioEngine } from './utils/birthdayAudio';

export default function App() {
  const [guestbookFocusSignal, setGuestbookFocusSignal] = useState(0);
  const [copiedFooterLink, setCopiedFooterLink] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToGuestbook = () => {
    scrollToSection('guestbook');
    setGuestbookFocusSignal((n) => n + 1);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedFooterLink(true);
      window.setTimeout(() => setCopiedFooterLink(false), 2400);
    } catch {
      // clipboard unavailable
    }
  };

  const handleFooterFireworks = () => {
    audioEngine.playCelebrationFanfare();
    const colors = ['#E11D48', '#F59E0B', '#FDE047', '#34D399', '#60A5FA', '#EC4899'];
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.78 }, colors });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#FFFBF2] text-[#18181B] flex flex-col">
        <Navbar onJumpToGuestbook={handleJumpToGuestbook} />

        <main className="flex-1">
          <HeroCountdown
            onJumpToCake={() => scrollToSection('cake')}
            onJumpToMusic={() => scrollToSection('music')}
          />

          <MemoriesGallery />

          <VirtualCakeSection />

          <MusicPlayerSection />

          <QuotesAndCardStudio />

          <GuestbookSection focusSignal={guestbookFocusSignal} />
        </main>

        <footer className="relative bg-[#1B0D16] text-[#F0DCE5] border-t border-[#F59E0B]/35 overflow-hidden">
          <TopBuntingCanopy dark />

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={RAVI_LOGO_SRC}
                alt={`Birthday emblem of ${RAVI_FULL_NAME}`}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-[#F59E0B] shrink-0"
              />
              <div>
                <p className="font-display text-xl font-semibold text-white">
                  Happy Birthday, {RAVI_FULL_NAME}
                </p>
                <p className="text-sm text-[#D6BDC9] mt-1">
                  Made with friendship, festive lights, and best wishes for a bright year ahead.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleFooterFireworks}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#18181B] bg-gradient-to-r from-[#FDE047] to-[#F59E0B] rounded-xl hover:from-[#FEF08A] hover:to-[#FBBF24] transition-colors whitespace-nowrap cursor-pointer"
              >
                <PartyPopper className="w-3.5 h-3.5" />
                Celebrate Again
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 rounded-xl hover:bg-white/20 transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedFooterLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                    Page Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Share Birthday Link
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Back to top"
                onClick={() => scrollToSection('top')}
                className="w-10 h-10 rounded-xl bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
