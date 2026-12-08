import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { ASSET_IMAGES } from '../data/artistData';
import { ArtistLogo } from './ArtistLogo';

interface HeroProps {
  onPlayFeaturedMix: () => void;
  onJumpToPressKit: () => void;
}

const CREDIBILITY_STATS = [
  {
    value: 'Years of Experience',
    label: 'Club, Festival & Radio Career',
    detail: 'Amsterdam · Ibiza · International Stages',
  },
  {
    value: '1.17M+ Streams',
    label: 'Spotify & Catalogue Reach',
    detail: 'Solo Releases & Dead As Disko',
  },
  {
    value: '#1 Chart Peak',
    label: 'Supported By & Label Releases',
    detail: 'Dead As Disko · Robin S · G*High · Studio 25',
  },
  {
    value: 'Amsterdam · Ibiza',
    label: 'Based in Europe · Worldwide',
    detail: 'Amnesia · Ushuaïa · Blue Marlin',
  },
];

export function Hero({ onPlayFeaturedMix, onJumpToPressKit }: HeroProps) {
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
              International DJ &amp; Music Producer · Promoter Booking &amp; EPK
            </p>

            <h1 id="hero-title" className="mb-5">
              <span className="sr-only">JUST DENNIS</span>
              <ArtistLogo variant="light" className="w-full max-w-[460px]" />
            </h1>

            <p className="font-[var(--font-display)] text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.14] mb-4">
              Hypnotic Tech Grooves &amp; Emotive Melodic Journeys for Late-Night Dancefloors.
            </p>

            <p className="text-sm sm:text-base text-[#D1DCE5] leading-relaxed max-w-2xl mb-8">
              Spanning Tech House, Melodic House, Funky House, Dance-Pop, and bespoke remixes —
              including <span className="text-white font-semibold">Dead As Disko</span>{' '}
              (&ldquo;Show Me Love&rdquo; feat. Robin S) and 12 years of Ibiza club culture.
            </p>

            {/* Primary Dual Promoter CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onPlayFeaturedMix}
                className="inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Play Featured Mix</span>
              </button>

              <button
                type="button"
                onClick={onJumpToPressKit}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-lg border border-[#455A6E] bg-[#1C2834]/90 hover:border-[#D4AF37] hover:bg-[#314354] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-xs"
              >
                <span>Promoter Press Kit</span>
                <ArrowDown className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              </button>

              <a
                href="https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[46px] px-4 py-3 text-sm font-medium text-[#D1DCE5] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Spotify Artist</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
