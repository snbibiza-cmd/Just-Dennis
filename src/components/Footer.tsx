import { ArrowUp } from 'lucide-react';
import { OFFICIAL_PROFILES } from '../data/artistData';
import { ArtistLogo } from './ArtistLogo';

const FOOTER_PROFILE_NAMES = [
  'Spotify',
  'SoundCloud',
  'YouTube',
  'Instagram',
  'Facebook',
  'Beatport',
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerProfiles = FOOTER_PROFILE_NAMES.map((name) =>
    OFFICIAL_PROFILES.find((profile) => profile.name === name)
  ).filter((profile): profile is NonNullable<typeof profile> => Boolean(profile));

  return (
    <footer className="border-t border-[#455A6E] bg-[#1C2834] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#455A6E]">
          <div>
            <ArtistLogo variant="light" className="w-[168px]" />
            <p className="text-sm text-[#D1DCE5] mt-2">
              Amsterdam - Ibiza - Beyond
            </p>
          </div>

          <nav
            aria-label="Official artist profiles"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#D1DCE5]"
          >
            {footerProfiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                {profile.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D1DCE5]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© 2026 JUST DENNIS. Amsterdam - Ibiza - Beyond.</p>
            <a
              href="mailto:TWNTY5records@gmail.com?subject=JUST%20DENNIS%20Booking%20Inquiry"
              className="text-[#D4AF37] hover:text-white transition-colors font-semibold"
            >
              TWNTY5records@gmail.com
            </a>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
