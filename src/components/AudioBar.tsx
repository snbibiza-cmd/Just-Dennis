import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, SkipBack, SkipForward, Volume2, X } from 'lucide-react';

export interface AudioTrackPayload {
  id: string;
  title: string;
  subtitle: string;
  artworkUrl?: string;
  previewUrl: string;
  spotifyUrl: string;
  songLabel?: string;
}

interface AudioBarProps {
  currentTrack: AudioTrackPayload | null;
  playlist: AudioTrackPayload[];
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSelectTrack: (track: AudioTrackPayload) => void;
  onClose: () => void;
}

export function AudioBar({
  currentTrack,
  playlist,
  isPlaying,
  onTogglePlay,
  onSelectTrack,
  onClose,
}: AudioBarProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (audio.src !== currentTrack.previewUrl) {
      audio.src = currentTrack.previewUrl;
      setProgress(0);
    }

    if (isPlaying) {
      void audio.play().catch(() => {
        // Autoplay restriction handled cleanly by user play toggle
      });
    } else {
      audio.pause();
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      if (playlist.length > 1 && currentTrack) {
        const idx = playlist.findIndex((t) => t.id === currentTrack.id);
        const nextTrack = playlist[(idx + 1) % playlist.length];
        onSelectTrack(nextTrack);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [playlist, currentTrack, onSelectTrack]);

  if (!currentTrack) {
    return <audio ref={audioRef} preload="none" className="hidden" />;
  }

  const currentIdx = playlist.findIndex((t) => t.id === currentTrack.id);

  const handleStep = (dir: -1 | 1) => {
    if (playlist.length === 0) return;
    const baseIdx = currentIdx >= 0 ? currentIdx : 0;
    const nextIdx = (baseIdx + dir + playlist.length) % playlist.length;
    onSelectTrack(playlist[nextIdx]);
  };

  return (
    <div
      role="region"
      aria-label="Persistent audio player"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#D4AF37]/60 bg-[#1C2834]/95 backdrop-blur-md text-white shadow-2xl"
    >
      <audio ref={audioRef} preload="none" className="hidden" />

      {/* Top micro progress bar */}
      <div className="h-[3px] w-full bg-[#314354]">
        <div
          className="h-full bg-[#D4AF37] transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#455A6E] bg-[#314354] shrink-0">
            {currentTrack.artworkUrl ? (
              <img
                src={currentTrack.artworkUrl}
                alt={currentTrack.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#D4AF37]">
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-[11px] text-[#D1DCE5] truncate">{currentTrack.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {playlist.length > 1 && (
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous preview track"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-[#D1DCE5] hover:text-white transition-colors cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause audio preview' : 'Play audio preview'}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-xs font-bold transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          {playlist.length > 1 && (
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next preview track"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-[#D1DCE5] hover:text-white transition-colors cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <a
            href={currentTrack.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors"
          >
            <span>{currentTrack.songLabel || 'Open Song'}</span>
            <ExternalLink className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio player"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-white/60 text-[#D1DCE5] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
