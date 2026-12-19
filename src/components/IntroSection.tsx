import { ASSET_IMAGES } from '../data/artistData';

const INTRO_PARAGRAPHS = [
  'Music has been part of my life for as long as I can remember. From Amsterdam to Ibiza and beyond, my journey has taken me through different music scenes, projects and experiences.',
  "My sound is rooted in House Music, from Funky and Jackin' House to Melodic House and modern Dance. For me, music is about putting passion, energy and heart into every track. I want people to feel the emotions, connect with the melodies and experience the energy when they listen.",
  'Alongside JUST DENNIS, I am also part of DEAD AS DISKO, another project I am proud of in my journey as a producer and artist.',
  'For more musical experiments, I am also part of Brendan & Dennis and Island Kings.',
  "I'm here to create, share and keep doing what I love.",
];

export function IntroSection() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="py-8 lg:py-11 bg-[#263544] border-b border-[#455A6E] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#455A6E] bg-[#314354] p-5 sm:p-7 lg:p-8 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="aspect-[4/5] max-w-[260px] mx-auto md:max-w-none rounded-xl overflow-hidden border border-[#455A6E] bg-[#1C2834] shadow-md">
              <img
                src={ASSET_IMAGES.bioLimestone}
                alt="Portrait of JUST DENNIS"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9">
            <p className="text-xs font-semibold tracking-wider text-[#D4AF37] mb-2">
              Introduction
            </p>
            <h2
              id="intro-heading"
              className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4"
            >
              Hi, I&apos;m Dennis, better known as JUST DENNIS.
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#D1DCE5] leading-[1.7] max-w-3xl">
              {INTRO_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-4 pt-3.5 border-t border-[#455A6E] font-[var(--font-display)] text-base sm:text-lg font-bold text-[#D4AF37]">
              Thanks for being part of the journey!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
