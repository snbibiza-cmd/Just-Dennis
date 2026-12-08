import { useState } from 'react';

interface ArtistLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function ArtistLogo({ variant = 'dark', className = 'w-44' }: ArtistLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`inline-block font-[var(--font-display)] font-black tracking-tight uppercase ${
          variant === 'dark' ? 'text-[#243647]' : 'text-white'
        }`}
      >
        JUST DENNIS
      </span>
    );
  }

  return (
    <span className={`relative block overflow-hidden aspect-[15/2] select-none ${className}`}>
      <img
        src="/assets/aistudio/JustDennis_Logo-wit_7360a99d.png"
        alt="JUST DENNIS"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover object-center scale-[1.16] ${
          variant === 'dark' ? 'brightness-0 opacity-95' : ''
        }`}
      />
    </span>
  );
}
