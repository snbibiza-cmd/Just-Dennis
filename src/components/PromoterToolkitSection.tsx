import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Image as ImageIcon,
  MapPin,
  X,
} from 'lucide-react';
import {
  DEAD_AS_DISKO_BEATPORT_URL,
  DEAD_AS_DISKO_BEATSTATS_URL,
  FULL_PRESS_BIO_180,
  NOTABLE_VENUES,
  PRESS_PHOTO_PACK,
  SHORT_FLYER_BIO_50,
  STUDIO25_SHOP_URL,
} from '../data/artistData';
import {
  downloadPressPhotosZip,
  downloadVectorLogosZip,
} from '../utils/assetDownloads';

interface LightboxPhoto {
  src: string;
  title: string;
  subtitle?: string;
}

export function PromoterToolkitSection() {
  const [bioTab, setBioTab] = useState<'short' | 'full'>('short');
  const [copiedBio, setCopiedBio] = useState(false);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [downloadedKey, setDownloadedKey] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const activeBioText = bioTab === 'short' ? SHORT_FLYER_BIO_50 : FULL_PRESS_BIO_180;

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(activeBioText);
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2400);
    } catch {
      setCopiedBio(false);
    }
  };

  const handleDownloadPhotos = async () => {
    setDownloadingKey('photos');
    try {
      await downloadPressPhotosZip(PRESS_PHOTO_PACK);
      setDownloadedKey('photos');
      window.setTimeout(() => setDownloadedKey(null), 2600);
    } finally {
      setDownloadingKey(null);
    }
  };

  const handleDownloadLogos = async () => {
    setDownloadingKey('logos');
    try {
      await downloadVectorLogosZip('/assets/aistudio/JustDennis_Logo-wit_7360a99d.png');
      setDownloadedKey('logos');
      window.setTimeout(() => setDownloadedKey(null), 2600);
    } finally {
      setDownloadingKey(null);
    }
  };

  return (
    <div className="bg-[#263544] text-white">
      {/* ============ PART 2 · PROMOTER TOOLKIT & COPY-READY BIOS (#263544 Marine Canvas) ============ */}
      <section
        id="press-kit"
        aria-labelledby="press-kit-heading"
        className="py-10 lg:py-14 bg-[#263544] border-b border-[#455A6E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-1.5">
                The Promoter Toolkit (Electronic Press Kit)
              </p>
              <h2
                id="press-kit-heading"
                className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Press Bios &amp; Instant Assets
              </h2>
              <p className="text-sm text-[#D1DCE5] mt-2 leading-relaxed">
                Everything club bookers, festival talent buyers, and press desks need — ready to
                copy or download in one click.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
              <a
                href={DEAD_AS_DISKO_BEATPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>Dead As Disko · Beatport</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href={DEAD_AS_DISKO_BEATSTATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>Dead As Disko · BeatStats Charts</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
              <a
                href={STUDIO25_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#455A6E] bg-[#314354] hover:border-[#D4AF37] text-xs font-semibold text-white transition-colors whitespace-nowrap"
              >
                <span>Studio 25 Shop</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 5. Copy-Ready Press Bios Card (Elevated Steel-Grey #314354) */}
          <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-5 sm:p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#455A6E]">
              <div
                role="tablist"
                aria-label="Select biography length"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#1C2834] border border-[#455A6E] self-start sm:self-auto"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={bioTab === 'short'}
                  onClick={() => {
                    setBioTab('short');
                    setCopiedBio(false);
                  }}
                  className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    bioTab === 'short'
                      ? 'bg-[#D4AF37] text-[#0F171F]'
                      : 'text-[#D1DCE5] hover:text-white'
                  }`}
                >
                  Short Bio ({SHORT_FLYER_BIO_50.trim().split(/\s+/).length} Words · Flyers)
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={bioTab === 'full'}
                  onClick={() => {
                    setBioTab('full');
                    setCopiedBio(false);
                  }}
                  className={`min-h-[38px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    bioTab === 'full'
                      ? 'bg-[#D4AF37] text-[#0F171F]'
                      : 'text-[#D1DCE5] hover:text-white'
                  }`}
                >
                  Full Bio ({FULL_PRESS_BIO_180.trim().split(/\s+/).length} Words · Press)
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyBio}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] text-[#0F171F] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                {copiedBio ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-[#455A6E] bg-[#1C2834] p-5 sm:p-6">
              <div className="space-y-4 text-sm sm:text-base text-[#D1DCE5] leading-[1.75]">
                {activeBioText.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-4 pt-3 border-t border-[#455A6E] text-xs text-[#D1DCE5] flex flex-wrap items-center justify-between gap-2 tabular-nums">
                <span>
                  {bioTab === 'short'
                    ? 'Formatted for event listings, ticketing & flyers'
                    : 'Formatted for festival press releases & interviews'}
                </span>
                <span>{activeBioText.trim().split(/\s+/).length} words</span>
              </p>
            </div>
          </div>

          {/* Notable Venues & Festivals List */}
          <div className="mt-6 rounded-2xl border border-[#455A6E] bg-[#314354] p-5 sm:p-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#455A6E]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#455A6E] bg-[#1C2834] text-[#D4AF37]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-white">
                    Notable Venues &amp; Festivals
                  </h3>
                </div>
              </div>
              <span className="text-xs text-[#D1DCE5]">
                Selected clubs, beach clubs &amp; festivals · Ibiza &amp; International
              </span>
            </div>

            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {NOTABLE_VENUES.map((venue) => (
                <li
                  key={venue.name}
                  className="rounded-xl border border-[#455A6E] bg-[#1C2834] px-3.5 py-2.5 flex flex-col justify-center"
                >
                  <span className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{venue.name}</span>
                  </span>
                  <span className="text-[11px] text-[#D1DCE5] pl-3.5 mt-0.5 truncate">
                    {venue.location}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 6. Promoter Asset Vault (2-Column Instant Download Cards) */}
          <div id="vault" className="mt-9 pt-8 border-t border-[#455A6E]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#D4AF37] mb-1">
                  Instant Promoter Asset Vault
                </p>
                <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                  Press Photos &amp; Vector Logos
                </h3>
              </div>
              <span className="text-xs text-[#D1DCE5]">
                Direct browser packaging · Ready for print &amp; event flyers
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Press Photos ZIP */}
              <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-6 flex flex-col justify-between gap-5 shadow-md">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#455A6E] bg-[#1C2834] text-[#D4AF37]">
                      <ImageIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#D1DCE5] tabular-nums">
                      {PRESS_PHOTO_PACK.length} High-Res JPGs
                    </span>
                  </div>
                  <h4 className="font-[var(--font-display)] text-lg font-bold text-white">
                    Press Photos ZIP
                  </h4>
                  <p className="text-xs text-[#D1DCE5] mt-1.5 leading-relaxed">
                    Approved portrait and landscape live DJ booth, festival tent, and editorial
                    shots ready for flyers and ticketing headers.
                  </p>

                  {/* Mini Clickable Photo Thumbnails */}
                  <div className="mt-4 grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                    {PRESS_PHOTO_PACK.map((photo) => (
                      <button
                        key={photo.filename}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: photo.url,
                            title: photo.title,
                            subtitle: 'Included in JUST_DENNIS_Press_Photos.zip',
                          })
                        }
                        aria-label={`Preview ${photo.title}`}
                        className="group relative aspect-square rounded-lg overflow-hidden border border-[#455A6E] bg-[#1C2834] cursor-pointer hover:border-[#D4AF37]"
                      >
                        <img
                          src={photo.url}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover object-[50%_22%] transition-transform duration-200 group-hover:scale-105"
                        />
                        <span className="sr-only">Inspect</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadPhotos}
                  disabled={downloadingKey === 'photos'}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] disabled:opacity-60 text-[#0F171F] text-xs font-bold transition-colors cursor-pointer"
                >
                  {downloadedKey === 'photos' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Photos ZIP Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {downloadingKey === 'photos' ? 'Packaging ZIP...' : 'Download Press Photos ZIP'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Card 2: Vector Logos ZIP */}
              <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-6 flex flex-col justify-between gap-5 shadow-md">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#455A6E] bg-[#1C2834] text-[#D4AF37]">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#D1DCE5]">
                      White &amp; Black PNG + SVG
                    </span>
                  </div>
                  <h4 className="font-[var(--font-display)] text-lg font-bold text-white">
                    Vector Logos ZIP
                  </h4>
                  <p className="text-xs text-[#D1DCE5] mt-1.5 leading-relaxed">
                    Official transparent white &amp; black PNG wordmarks plus scalable white and
                    dark SVG vector files for posters and stage LEDs.
                  </p>

                  {/* Logo Variants Preview */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-[#455A6E] bg-[#1C2834] p-3 flex items-center justify-center h-14">
                      <img
                        src="/assets/aistudio/JustDennis_Logo-wit_7360a99d.png"
                        alt="JUST DENNIS white logo preview"
                        className="max-h-7 w-auto object-contain"
                      />
                    </div>
                    <div className="rounded-lg border border-[#455A6E] bg-white p-3 flex items-center justify-center h-14">
                      <img
                        src="/assets/aistudio/JustDennis_Logo-wit_7360a99d.png"
                        alt="JUST DENNIS dark ink logo preview"
                        className="max-h-7 w-auto object-contain brightness-0"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadLogos}
                  disabled={downloadingKey === 'logos'}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#B89327] disabled:opacity-60 text-[#0F171F] text-xs font-bold transition-colors cursor-pointer"
                >
                  {downloadedKey === 'logos' ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Logos ZIP Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {downloadingKey === 'logos' ? 'Generating Logos...' : 'Download Vector Logos ZIP'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Press Photos */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="epk-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C2834]/90 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl overflow-hidden bg-[#314354] border border-[#455A6E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#455A6E]">
              <div>
                <h3
                  id="epk-lightbox-title"
                  className="font-[var(--font-display)] text-base sm:text-lg font-bold text-white"
                >
                  {lightbox.title}
                </h3>
                {lightbox.subtitle && (
                  <p className="text-xs text-[#D1DCE5] mt-0.5">{lightbox.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#455A6E] bg-[#1C2834] hover:border-[#D4AF37] text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#1C2834] flex items-center justify-center max-h-[75vh] overflow-hidden p-3">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
