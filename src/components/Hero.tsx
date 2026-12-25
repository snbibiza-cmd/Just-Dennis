import { Play } from 'lucide-react';
import { ASSET_IMAGES } from '../data/artistData';
import { ArtistLogo } from './ArtistLogo';

const CREDIBILITY_STATS = [
  {
    value: '12 Years',
    label: 'Ibiza Club Culture',
    detail: 'Amsterdam · Ibiza · International Stages',
  },
  {
    value: '1.17M+ Streams',
    label: 'Spotify & Catalogue Reach',
    detail: 'Solo Releases & Dead As Disko',
  },
  {
    value: 'Amnesia · Ushuaïa · Blue Marlin',
    label: 'Selected Venues',
    detail: 'Ibiza & International',
  },
  {
    value: 'Based in Koh Samui',
    label: 'Available Locally',
    detail: 'Worldwide Bookings',
  },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-[#1C2834] text-white">
      {/* 2. Sleek Full-Width Hero Banner */}
      <div className="relative min-h-[520px] lg:min-h-[580px] flex items-end overflow-hidden border-b border-[#455A6E]">
        {/* Edge-to-Edge Live Club/Festival Background */}
        <img
          src={ASSET_IMAGES.heroStage}
          alt="JUST DENNIS performing live at Pioneer decks under club LED truss lighting in front of an energetic crowd"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[60%_24%] brightness-105 contrast-[1.03]"
        />

        {/* Light Localized Marine Scrim: lets the DJ, decks & crowd shine clearly while keeping bottom-left copy legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C2834]/90 via-[#1C2834]/32 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C2834]/75 via-[#1C2834]/28 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 lg:pb-12">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#D4AF37] mb-4">
              INTERNATIONAL DJ &amp; MUSIC PRODUCER | BOOKINGS &amp; ARTIST PROFILE
            </p>

            <h1 id="hero-title" className="mb-5">
              <span className="sr-only">JUST DENNIS</span>
              <ArtistLogo variant="light" className="w-full max-w-[460px]" />
            </h1>

            <p className="font-[var(--font-display)] text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-white leading-[1.28] mb-3 max-w-2xl">
              Funky, melodic and tech house for beach clubs, clubs and festivals.
            </p>

            <p className="text-sm sm:text-base text-[#D1DCE5] leading-relaxed max-w-2xl mb-1.5">
              12 years of Ibiza club culture. Co-creator of Dead As Disko, Show Me Love feat. Robin S.
            </p>

            <p className="text-sm sm:text-base text-[#D1DCE5] leading-relaxed max-w-2xl mb-6">
              Based in Koh Samui · Amsterdam and Ibiza roots · Worldwide bookings
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#live-sets"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-sm font-bold text-[#0F171F] transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Play Promo Mix</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#455A6E] bg-[#1C2834]/85 hover:border-[#D4AF37] text-sm font-semibold text-white transition-colors whitespace-nowrap"
              >
                Book JUST DENNIS
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Social Proof & Stats Strip (Deeper Slate-Marine Band #1C2834) */}
      <div className="border-b border-[#455A6E] bg-[#1C2834]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {CREDIBILITY_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index > 0 ? 'lg:border-l lg:border-[#455A6E] lg:pl-7' : ''
                }
              >
                <p className="font-[var(--font-display)] text-xl sm:text-2xl lg:text-[26px] font-bold text-[#D4AF37] tabular-nums leading-tight">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-white mt-1">{stat.label}</p>
                <p className="text-xs text-[#D1DCE5] mt-0.5">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
