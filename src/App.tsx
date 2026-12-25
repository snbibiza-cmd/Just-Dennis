/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AudioBar, AudioTrackPayload } from './components/AudioBar';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { Navbar } from './components/Navbar';
import { PromoterToolkitSection } from './components/PromoterToolkitSection';
import { SoundAndLiveSection } from './components/SoundAndLiveSection';
import { SELECTED_RELEASES } from './data/artistData';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<AudioTrackPayload | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const previewPlaylist = useMemo<AudioTrackPayload[]>(() => {
    return SELECTED_RELEASES.filter((r) => r.previewUrl).map((r) => ({
      id: r.id,
      title: r.title,
      subtitle: `${r.credits} · ${r.meta}`,
      artworkUrl: r.artworkUrl,
      previewUrl: r.previewUrl!,
      spotifyUrl: r.spotifyUrl,
      songLabel: 'Open on Spotify',
    }));
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayTrack = (track: AudioTrackPayload) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying((prev) => !prev);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#263544] text-white ${
        currentTrack ? 'pb-16' : ''
      }`}
    >
      <a
        href="#live-sets"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#D4AF37] focus:text-[#0F171F] focus:text-sm focus:font-bold"
      >
        Skip to listen section
      </a>

      <Navbar onBookClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        {/* PART 1: THE PROMOTER HOOK (Landing Page Experience) */}
        <Hero />

        <SoundAndLiveSection
          currentTrackId={currentTrack?.id ?? null}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrack}
        />

        <IntroSection />

        {/* PART 2: THE PROMOTER TOOLKIT (Press Kit & Booking) */}
        <PromoterToolkitSection />

        <ContactSection />
      </main>

      <Footer />

      <AudioBar
        currentTrack={currentTrack}
        playlist={previewPlaylist}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onSelectTrack={(track) => {
          setCurrentTrack(track);
          setIsPlaying(true);
        }}
        onClose={() => {
          setIsPlaying(false);
          setCurrentTrack(null);
        }}
      />
    </div>
  );
}
