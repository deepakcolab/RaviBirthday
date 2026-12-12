import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RAVI_FULL_NAME, RAVI_LOGO_SRC } from '../data/raviContent';

interface NavbarProps {
  onJumpToGuestbook: () => void;
}

const NAV_LINKS = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#memories', label: 'Memories' },
  { href: '#cake', label: 'Cake' },
  { href: '#music', label: 'Music' },
  { href: '#quotes', label: 'Quotes' },
];

export function Navbar({ onJumpToGuestbook }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#1B0D16]/94 backdrop-blur-md border-b border-[#F59E0B]/35 text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Custom AI Birthday Boy Logo + Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-display text-lg sm:text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDE047] rounded-lg"
        >
          <img
            src={RAVI_LOGO_SRC}
            alt={`Birthday emblem of ${RAVI_FULL_NAME}`}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-[#F59E0B] shadow-[0_0_16px_rgba(245,158,11,0.45)] shrink-0"
          />
          <span>Ravi · Dec 14</span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F4E8EC]/85">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FDE047] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDE047] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToGuestbook}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#18181B] bg-gradient-to-r from-[#FDE047] to-[#F59E0B] rounded-xl hover:from-[#FEF08A] hover:to-[#FBBF24] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
          >
            Sign Guestbook
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#F59E0B]/35 bg-[#2A1422] text-white hover:bg-[#3A1C2F] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#F59E0B]/25 bg-[#1B0D16] px-4 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-base font-medium text-white rounded-xl hover:bg-[#2A1422] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToGuestbook();
              }}
              className="mt-2 w-full py-3 px-4 text-sm font-semibold text-[#18181B] bg-gradient-to-r from-[#FDE047] to-[#F59E0B] rounded-xl hover:from-[#FEF08A] hover:to-[#FBBF24] transition-colors cursor-pointer"
            >
              Sign Guestbook
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
