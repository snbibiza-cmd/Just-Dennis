import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Film,
  Pause,
  Play,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  COMPILATION_ALBUMS,
  DEAD_AS_DISKO_BEATPORT_TOP10,
  DEAD_AS_DISKO_BEATPORT_URL,
  DEAD_AS_DISKO_BEATSTATS_URL,
  LIVE_SETS,
  STUDIO25_SHOP_URL,
  VERIFIED_VIDEOS,
} from '../data/artistData';
import type { AudioTrackPayload } from './AudioBar';

interface SoundAndLiveSectionProps {
  currentTrackId: string | null;
  isPlaying: boolean;
  onPlayTrack: (track: AudioTrackPayload) => void;
}

export function SoundAndLiveSection({
  currentTrackId,
  isPlaying,
  onPlayTrack,
}: SoundAndLiveSectionProps) {
  const [showAllCompilations, setShowAllCompilations] = useState(false);
  const [playingVideoIds, setPlayingVideoIds] = useState<Record<string, boolean>>({});
  const [playingSetIds, setPlayingSetIds] = useState<Record<string, boolean>>({});

  const visibleCompilations = showAllCompilations
    ? COMPILATION_ALBUMS
    : COMPILATION_ALBUMS.slice(0, 4);

  const activateVideo = (id: string) => {
    setPlayingVideoIds((prev) => ({ ...prev, [id]: true }));
  };

  const activateSet = (id: string) => {
    setPlayingSetIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="bg-[#263544] text-white">
      {/* ============ 01. LIVE SETS & PROMO MIXES WITH VISUAL ARTWORK (#263544) ============ */}
      <section
        id="live-sets"
        aria-labelledby="live-sets-heading"
        className="py-8 lg:py-11 bg-[#263544] border-b border-[#455A6E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1">
                01. Live Sets &amp; Promo Mixes
              </p>
              <h2
                id="live-sets-heading"
                className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                Featured Live Sets
              </h2>
            </div>

            <a
              href="https://soundcloud.com/just-dennis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>All Sets on SoundCloud</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {LIVE_SETS.map((set) => {
              const isLoaded = Boolean(playingSetIds[set.id]);
              return (
                <article
                  key={set.id}
                  className="rounded-2xl border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37]/80 overflow-hidden shadow-lg transition-colors flex flex-col"
                >
                  {isLoaded ? (
                    <div className="flex flex-col flex-1">
                      <div className="relative h-[220px] sm:h-[260px] w-full bg-[#1C2834]">
                        <iframe
                          title={set.title}
                          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
                            `https://api.soundcloud.com/tracks/${set.trackId}`
                          )}&color=%23D4AF37&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`}
                          allow="autoplay; encrypted-media"
                          className="w-full h-full border-0"
                        />
                      </div>
                      <div className="px-4 sm:px-5 py-3.5 border-t border-[#455A6E] flex flex-wrap items-center justify-between gap-2.5">
                        <div className="min-w-0">
                          <a
                            href={set.soundcloudUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-[var(--font-display)] text-base font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug truncate block"
                          >
                            {set.title}
                          </a>
                          <p className="text-[11px] text-[#D4AF37] font-semibold">
                            {set.subtitle}
                          </p>
                        </div>
                        <a
                          href={set.soundcloudUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>SoundCloud</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row flex-1">
                      <button
                        type="button"
                        onClick={() => activateSet(set.id)}
                        aria-label={`Play ${set.title}`}
                        className="group relative aspect-square sm:w-[220px] lg:w-[230px] bg-[#1C2834] overflow-hidden shrink-0 cursor-pointer text-left"
                      >
                        <img
                          src={set.artworkUrl}
                          alt={set.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-[#1C2834]/35 group-hover:bg-[#1C2834]/20 transition-colors flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#D4AF37] group-hover:bg-[#B89327] text-[#0F171F] shadow-xl transition-transform duration-200 group-hover:scale-105">
                            <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                        <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-0.5 rounded-md border border-[#D4AF37]/60 bg-[#1C2834]/90 backdrop-blur-xs text-[11px] font-bold text-[#D4AF37]">
                          {set.tag}
                        </span>
                      </button>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:border-l border-t sm:border-t-0 border-[#455A6E]">
                        <div>
                          <p className="text-[11px] font-semibold text-[#D4AF37] mb-1">
                            {set.subtitle}
                          </p>
                          <a
                            href={set.soundcloudUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-[var(--font-display)] text-lg font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug block"
                          >
                            {set.title}
                          </a>
                          <p className="text-xs sm:text-sm text-[#D1DCE5] mt-2 leading-relaxed">
                            {set.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => activateSet(set.id)}
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>Play Live Set</span>
                          </button>
                          <a
                            href={set.soundcloudUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap"
                          >
                            <span>SoundCloud</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 02. SOUND & DISCOGRAPHY — FEATURED ON COMPILATIONS (#263544) ============ */}
      <section
        id="sound"
        aria-labelledby="sound-heading"
        className="py-8 lg:py-10 bg-[#263544] border-b border-[#455A6E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1">
                02. Sound &amp; Discography
              </p>
              <h2
                id="sound-heading"
                className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                Featured On Compilations
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <a
                href="https://www.beatport.com/artist/just-dennis/429019"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
              >
                <span>Beatport Catalogue</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href={DEAD_AS_DISKO_BEATPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
              >
                <span>Dead As Disko · Beatport</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href={DEAD_AS_DISKO_BEATSTATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
              >
                <span>Dead As Disko · BeatStats Charts</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href="https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
              >
                <span>Spotify</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href={STUDIO25_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
              >
                <span>Studio 25 Shop</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Compact Scannable Compilation Albums Grid (#314354) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleCompilations.map((album) => {
              const isActive = currentTrackId === album.id && isPlaying;
              return (
                <article
                  key={album.id}
                  className={`rounded-xl border px-4 py-3 flex items-center justify-between gap-3 transition-colors shadow-sm ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#314354]'
                      : 'border-[#455A6E] bg-[#314354] hover:border-[#D4AF37]/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {album.previewUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          onPlayTrack({
                            id: album.id,
                            title: album.featuredTrack || album.title,
                            subtitle: album.title,
                            previewUrl: album.previewUrl!,
                            spotifyUrl: album.albumUrl,
                            songLabel: 'Open Compilation',
                          })
                        }
                        aria-label={`${isActive ? 'Pause' : 'Play'} ${album.featuredTrack || album.title}`}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                          isActive
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0F171F]'
                            : 'border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-[#D4AF37]'
                        }`}
                      >
                        {isActive ? (
                          <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                    <div className="min-w-0">
                      <a
                        href={album.albumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-[var(--font-display)] text-sm font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug truncate block"
                      >
                        {album.title}
                      </a>
                      <p className="text-[11px] text-[#D1DCE5] mt-0.5 truncate">
                        {[album.featuredTrack, album.label].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-[#D4AF37]/50 bg-[#1C2834] text-xs font-bold text-[#D4AF37] tabular-nums">
                      {album.year}
                    </span>
                    <a
                      href={album.albumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${album.title}`}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-[#D1DCE5] hover:text-[#D4AF37] transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {COMPILATION_ALBUMS.length > 4 && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowAllCompilations((prev) => !prev)}
                aria-expanded={showAllCompilations}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>
                  {showAllCompilations
                    ? 'Show Fewer Compilations'
                    : `View All ${COMPILATION_ALBUMS.length} Compilations`}
                </span>
                {showAllCompilations ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                )}
              </button>
            </div>
          )}

          {/* Compact Dead As Disko · Beatport Top 10 */}
          <div className="mt-8 pt-7 border-t border-[#455A6E]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1">
                  Dead As Disko · Beatport Artist Catalogue
                </p>
                <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Dead As Disko · Beatport Top 10
                </h3>
              </div>

              <a
                href={DEAD_AS_DISKO_BEATPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-xs font-bold text-[#0F171F] transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                <span>Open Full Beatport Chart</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {DEAD_AS_DISKO_BEATPORT_TOP10.map((track) => {
                const isActive = currentTrackId === track.id && isPlaying;
                return (
                  <li
                    key={track.id}
                    className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors shadow-sm ${
                      isActive
                        ? 'border-[#D4AF37] bg-[#314354]'
                        : 'border-[#455A6E] bg-[#314354] hover:border-[#D4AF37]/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          onPlayTrack({
                            id: track.id,
                            title: track.title,
                            subtitle: `${track.artists} · ${track.label}`,
                            artworkUrl: track.artworkUrl,
                            previewUrl: track.previewUrl,
                            spotifyUrl: track.songUrl,
                            songLabel: track.songUrl.includes('spotify.com')
                              ? 'Open on Spotify'
                              : 'Open Song',
                          })
                        }
                        aria-label={`${isActive ? 'Pause' : 'Play'} ${track.title}`}
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                          isActive
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0F171F]'
                            : 'border-[#D4AF37]/40 bg-[#1C2834] hover:border-[#D4AF37] text-[#D4AF37]'
                        }`}
                      >
                        {isActive ? (
                          <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                        )}
                      </button>

                      <span className="text-xs font-bold text-[#D4AF37] tabular-nums shrink-0 w-5 text-center">
                        {String(track.rank).padStart(2, '0')}
                      </span>

                      <div className="min-w-0">
                        <a
                          href={track.songUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-[var(--font-display)] text-sm font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug truncate block"
                        >
                          {track.title}
                        </a>
                        <p className="text-[11px] text-[#D1DCE5] mt-0.5 truncate">
                          {track.artists} · {track.label} · {track.genre}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {track.chartNote && (
                        <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-[#455A6E] bg-[#1C2834] text-[11px] font-semibold text-[#D4AF37] tabular-nums whitespace-nowrap">
                          {track.chartNote}
                        </span>
                      )}
                      <a
                        href={track.beatportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Find ${track.title} on Beatport`}
                        aria-label={`Find ${track.title} on Beatport`}
                        className="inline-flex items-center px-2 h-7 rounded-md border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-[11px] font-semibold text-[#D1DCE5] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
                      >
                        Beatport
                      </a>
                      <a
                        href={track.songUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open ${track.title}`}
                        aria-label={`Open ${track.title}`}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-[#D1DCE5] hover:text-[#D4AF37] transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ PART 1 · LIVE ENERGY & YOUTUBE REMIX VIDEO GRID (#1C2834) ============ */}
      <section
        id="live-energy"
        aria-labelledby="live-energy-heading"
        className="py-10 lg:py-14 border-b border-[#455A6E] bg-[#1C2834]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1.5">
                03. Music Video Releases &amp; Live Energy
              </p>
              <h2
                id="live-energy-heading"
                className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Music Video Releases &amp; Remixes
              </h2>
              <p className="text-sm text-[#D1DCE5] mt-2 leading-relaxed">
                Stream official YouTube music video releases, remixes, and Studio 25 Music mixes
                directly below. For more musical experiments, check out{' '}
                <span className="text-white font-semibold">Brendan &amp; Dennis</span> and{' '}
                <span className="text-white font-semibold">Island Kings</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-auto">
              <a
                href="https://www.youtube.com/@OfficialJustDennis?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-xs font-bold text-[#0F171F] transition-colors whitespace-nowrap"
              >
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Subscribe @OfficialJustDennis</span>
              </a>
              <a
                href="https://www.youtube.com/@Studio25music/featured"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>@Studio25music</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Clean Responsive Playable YouTube Video Grid (Latest Remixes + Featured Originals) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {VERIFIED_VIDEOS.map((video) => {
              const isLoaded = Boolean(playingVideoIds[video.id]);
              return (
                <article
                  key={video.id}
                  className="rounded-xl border border-[#455A6E] bg-[#314354] overflow-hidden flex flex-col justify-between shadow-md"
                >
                  <div className="relative aspect-video w-full bg-[#263544]">
                    {isLoaded ? (
                      <iframe
                        title={video.title}
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => activateVideo(video.id)}
                        aria-label={`Play ${video.title}`}
                        className="group relative w-full h-full cursor-pointer text-left"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                          alt={`${video.title} — ${video.credits}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1C2834]/85 via-[#1C2834]/25 to-transparent flex items-center justify-center">
                          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#D4AF37] group-hover:bg-[#B89327] text-[#0F171F] shadow-xl transition-transform duration-200 group-hover:scale-105">
                            <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-2.5 border-t border-[#455A6E]">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-semibold text-[#D4AF37]">
                          {video.genre}
                        </span>
                        <a
                          href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${video.title} on YouTube`}
                          className="text-[11px] font-medium text-[#D1DCE5] hover:text-[#D4AF37] inline-flex items-center gap-0.5 shrink-0"
                        >
                          <span>YouTube</span>
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                      <a
                        href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-[var(--font-display)] text-sm sm:text-base font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug block"
                      >
                        {video.title}
                      </a>
                      <p className="text-xs text-[#D1DCE5] mt-1">{video.credits}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Compact Stage POV & La Troya Ibiza Live Strip */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <figure className="rounded-xl border border-[#455A6E] bg-[#314354] overflow-hidden shadow-md flex flex-col sm:flex-row">
              <div className="aspect-[16/10] sm:aspect-auto sm:w-48 bg-[#263544] shrink-0 overflow-hidden">
                <img
                  src={ASSET_IMAGES.boothCrowdPOV}
                  alt="JUST DENNIS performing at Viva Ibiza Festival behind Pioneer decks overlooking a packed dancefloor"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#D4AF37]">
                  Viva Ibiza Festival · Booth POV
                </p>
                <p className="text-xs sm:text-sm text-[#D1DCE5] mt-1">
                  Live booth perspective from Viva Ibiza Festival overlooking a packed mainstage crowd.
                </p>
              </figcaption>
            </figure>

            <figure className="rounded-xl border border-[#455A6E] bg-[#314354] overflow-hidden shadow-md flex flex-col sm:flex-row">
              <div className="aspect-[16/10] sm:aspect-auto sm:w-48 bg-[#263544] shrink-0 overflow-hidden">
                <img
                  src={ASSET_IMAGES.laTroyaIbiza}
                  alt="JUST DENNIS with the La Troya Ibiza Amsterdam edition crew backstage"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#D4AF37]">
                  La Troya Ibiza · Amsterdam Edition
                </p>
                <p className="text-xs sm:text-sm text-[#D1DCE5] mt-1">
                  Backstage with the iconic La Troya Ibiza cast bridging Ibiza club culture &amp; Amsterdam.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
