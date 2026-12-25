import { useState } from 'react';
import {
  ArrowUpRight,
  Film,
  Pause,
  Play,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  BOOKABLE_FORMATS,
  DEAD_AS_DISKO_BEATPORT_URL,
  HOMEPAGE_VIDEOS,
  LIVE_SETS,
  SELECTED_RELEASES,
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
  const [playingVideoIds, setPlayingVideoIds] = useState<Record<string, boolean>>({});
  const [playingSetIds, setPlayingSetIds] = useState<Record<string, boolean>>({});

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
              <h2
                id="live-sets-heading"
                className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                01. Listen: Live Sets &amp; Promo Mixes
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {BOOKABLE_FORMATS.map((format) => (
              <a
                key={format.id}
                href={format.soundcloudUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors shadow-sm"
              >
                <div>
                  <h3 className="font-[var(--font-display)] text-base sm:text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {format.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D1DCE5] mt-1.5 leading-relaxed">
                    {format.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37]">
                  <span>{format.buttonLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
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
                            <span>{set.tag === 'Promo Mix' ? 'Play Promo Mix' : 'Play Live Set'}</span>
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

      {/* ============ 02. SELECTED RELEASES (#263544) ============ */}
      <section
        id="sound"
        aria-labelledby="sound-heading"
        className="py-8 lg:py-10 bg-[#263544] border-b border-[#455A6E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <h2
              id="sound-heading"
              className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              02. Selected Releases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SELECTED_RELEASES.map((release) => {
              const isActive = currentTrackId === release.id && isPlaying;
              return (
                <article
                  key={release.id}
                  className={`rounded-xl border p-3.5 flex items-center gap-3.5 transition-colors shadow-sm ${
                    isActive
                      ? 'border-[#D4AF37] bg-[#314354]'
                      : 'border-[#455A6E] bg-[#314354] hover:border-[#D4AF37]/80'
                  }`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#455A6E] bg-[#1C2834] shrink-0">
                    {release.artworkUrl && (
                      <img
                        src={release.artworkUrl}
                        alt={release.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    )}
                    {release.previewUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          onPlayTrack({
                            id: release.id,
                            title: release.title,
                            subtitle: `${release.credits} · ${release.meta}`,
                            artworkUrl: release.artworkUrl,
                            previewUrl: release.previewUrl!,
                            spotifyUrl: release.spotifyUrl,
                            songLabel: 'Open on Spotify',
                          })
                        }
                        aria-label={`${isActive ? 'Pause' : 'Play'} ${release.title}`}
                        className={`absolute inset-0 flex items-center justify-center transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#1C2834]/55 text-[#D4AF37]'
                            : 'bg-[#1C2834]/35 hover:bg-[#1C2834]/55 text-white hover:text-[#D4AF37]'
                        }`}
                      >
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F171F] shadow-md">
                          {isActive ? (
                            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <a
                      href={release.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[var(--font-display)] text-sm sm:text-base font-bold text-white hover:text-[#D4AF37] transition-colors leading-snug truncate block"
                    >
                      {release.title}
                    </a>
                    <p className="text-xs text-[#D1DCE5] mt-0.5 truncate">{release.credits}</p>
                    <p className="text-[11px] text-[#D4AF37] font-semibold mt-0.5 truncate">
                      {release.meta}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <a
                        href={release.beatportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D1DCE5] hover:text-[#D4AF37] transition-colors"
                      >
                        <span>Beatport</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                      <a
                        href={release.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D1DCE5] hover:text-[#D4AF37] transition-colors"
                      >
                        <span>Spotify</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <a
              href="https://www.beatport.com/artist/just-dennis/429019"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
            >
              <span>Beatport Catalogue</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            </a>
            <a
              href={DEAD_AS_DISKO_BEATPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
            >
              <span>Dead As Disko on Beatport</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            </a>
            <a
              href="https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-white transition-colors whitespace-nowrap"
            >
              <span>Spotify</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            </a>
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
              <h2
                id="live-energy-heading"
                className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                03. Music Videos &amp; Live Energy
              </h2>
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

          {/* Clean Responsive Playable YouTube Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOMEPAGE_VIDEOS.map((video) => {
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
