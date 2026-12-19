import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ArtistLogo } from './ArtistLogo';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_ITEMS = [
  { id: 'live-sets', label: 'Live Sets' },
  { id: 'sound', label: 'Sound' },
  { id: 'live-energy', label: 'Live Energy' },
  { id: 'press-kit', label: 'Press Kit' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1C2834]/90 backdrop-blur-md border-b border-[#455A6E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Crisp White Artist Logo on Translucent Marine Glass */}
        <a
          href="#top"
          aria-label="JUST DENNIS — Home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity py-1"
        >
          <ArtistLogo variant="light" className="w-[144px] sm:w-[168px]" />
        </a>

        {/* Zone 2: Quick-Jump Promoter Links in Ice-Grey & Crisp White */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-white' : 'text-[#D1DCE5] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D4AF37] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Metallic Gold "Book Artist" Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="hidden md:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-bold tracking-wide text-[#0F171F] bg-[#D4AF37] hover:bg-[#B89327] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Artist
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#455A6E] bg-[#314354] text-white hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Gold Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[#D4AF37] transition-[transform] duration-150 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#455A6E] bg-[#1C2834]/95 backdrop-blur-md px-4 py-4 space-y-1 shadow-xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="flex items-center justify-between min-h-[44px] px-3 rounded-lg text-base font-semibold text-white hover:bg-[#314354] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-[#D4AF37] text-sm">
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#455A6E]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-[#0F171F] bg-[#D4AF37] hover:bg-[#B89327] rounded-lg transition-colors cursor-pointer"
            >
              Book Artist
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
