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
import {
  COMPILATION_ALBUMS,
  DEAD_AS_DISKO_BEATPORT_TOP10,
  JUST_DENNIS_PRODUCTIONS,
} from './data/artistData';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState<AudioTrackPayload | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const previewPlaylist = useMemo<AudioTrackPayload[]>(() => {
    return [
      ...JUST_DENNIS_PRODUCTIONS.filter((p) => p.previewUrl).map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.credits,
        artworkUrl: p.artworkUrl,
        previewUrl: p.previewUrl!,
        spotifyUrl: p.spotifyUrl,
        songLabel: 'Open on Spotify',
      })),
      ...DEAD_AS_DISKO_BEATPORT_TOP10.map((t) => ({
        id: t.id,
        title: t.title,
        subtitle: `${t.artists} · ${t.label}`,
        artworkUrl: t.artworkUrl,
        previewUrl: t.previewUrl,
        spotifyUrl: t.songUrl,
        songLabel: t.songUrl.includes('spotify.com') ? 'Open on Spotify' : 'Open Song',
      })),
      ...COMPILATION_ALBUMS.filter((c) => c.previewUrl).map((c) => ({
        id: c.id,
        title: c.featuredTrack || c.title,
        subtitle: c.title,
        previewUrl: c.previewUrl!,
        spotifyUrl: c.albumUrl,
        songLabel: 'Open Compilation',
      })),
    ];
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayFeaturedMix = () => {
    if (!currentTrack && previewPlaylist.length > 0) {
      setCurrentTrack(previewPlaylist[0]);
      setIsPlaying(true);
    } else if (currentTrack) {
      setIsPlaying(true);
    }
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
        href="#sound"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#D4AF37] focus:text-[#0F171F] focus:text-sm focus:font-bold"
      >
        Skip to sound showcase
      </a>

      <Navbar onBookClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        {/* PART 1: THE PROMOTER HOOK (Landing Page Experience) */}
        <Hero
          onPlayFeaturedMix={handlePlayFeaturedMix}
          onJumpToPressKit={() => scrollToSection('press-kit')}
        />

        <IntroSection />

        <SoundAndLiveSection
          currentTrackId={currentTrack?.id ?? null}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrack}
        />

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
