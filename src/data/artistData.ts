export type SoundTag =
  | 'Tech House'
  | 'House'
  | 'Melodic'
  | 'Dance / Pop'
  | 'Funky House'
  | 'Remixes';

export interface ReleaseItem {
  id: string;
  title: string;
  artists: string;
  label: string;
  genre: string;
  releaseYear?: string;
  soundTags: SoundTag[];
  chartNote?: string;
  artworkUrl?: string;
  monogram: string;
  accentHex: string;
  spotifyId?: string;
  spotifyType?: 'album' | 'track';
  previewUrl?: string;
  beatportUrl: string;
  spotifyUrl: string;
}

export interface ProductionItem {
  id: string;
  title: string;
  credits: string;
  styleLabel: string;
  releaseYear?: string;
  source?: 'spotify' | 'youtube';
  soundTags: SoundTag[];
  youtubeId?: string;
  artworkUrl?: string;
  spotifyId?: string;
  spotifyType?: 'album' | 'track';
  previewUrl?: string;
  beatportUrl: string;
  spotifyUrl: string;
}

export interface FlyerItem {
  id: string;
  title: string;
  venue: string;
  period: string;
  imageUrl: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  credits: string;
  genre: string;
  category: 'originals' | 'remixes';
}

export interface CareerMilestone {
  id: string;
  when: string;
  title: string;
  summary: string;
  detail: string;
  venues?: string[];
}

export interface SocialProfile {
  name: string;
  note: string;
  url: string;
}

export const ARTIST_SOUNDS: SoundTag[] = [
  'Tech House',
  'House',
  'Melodic',
  'Dance / Pop',
  'Funky House',
  'Remixes',
];

export const SPOTIFY_EMBEDS = {
  artist: {
    id: '4SWUFU2CVAxuLQ2vLAXUst',
    type: 'artist' as const,
    label: 'Just Dennis · Artist',
    url: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
  playlistAll: {
    id: '3WC6YrOT7gTxbT4krRRMVe',
    type: 'playlist' as const,
    label: 'All Just Dennis Music (23)',
    url: 'https://open.spotify.com/playlist/3WC6YrOT7gTxbT4krRRMVe',
  },
  deadAsDisko: {
    id: '5jFzcvRMlGzaq2mjfXdV5w',
    type: 'artist' as const,
    label: 'Dead As Disko',
    url: 'https://open.spotify.com/artist/5jFzcvRMlGzaq2mjfXdV5w',
  },
};

export const ASSET_IMAGES = {
  bioLimestone: '/assets/aistudio/WhatsApp_Image_2026-10-17_at_08.39.17_b8c320db.jpeg',
  liveWaterfront:
    '/assets/aistudio/img-u7534494131174673574-1-same-for-this-picture-super-now-make-my-i-little-les-on-top-of-the-pictu_328bf364.jpg',
  heroStage:
    '/assets/aistudio/img-u7535912628129250421-1-remove-the-christmas-coloured-lights-on-the-top-ma_dc89bc0e.jpg',
  boothCrowdPOV:
    '/assets/aistudio/img-u7535909864442595158-1-make-this-a-header-picture-and-put-a-big-mixed-cro-remove-beach-chairs-be_b0f45ec3.jpg',
  laTroyaIbiza:
    '/assets/aistudio/img-u7535908844941050611-1-make-this-picture-ready-for-my-website_14e0fb6c.jpg',
  liveFestival:
    '/assets/aistudio/img-u7534491482052418873-1-make-the-crowd-bigger-and-mixed-male-and-females-m-and-now-slight-blur-ov_70b594d3.jpg',
  liveClubBooth:
    '/assets/aistudio/504824888_2998234957004065_2756747928100469121_n_433d4841.jpg',
  heroTonearm: '/src/assets/images/art_just_wont_do_1796435116176.jpg',
  ibizaTerrace: '/src/assets/images/ibiza_terrace_session_1796435115522.jpg',
  showMeLove: '/src/assets/images/art_show_me_love_1796435115658.jpg',
  justWontDo: '/src/assets/images/art_just_wont_do_1796435116176.jpg',
  earnedIt: '/src/assets/images/art_earned_it_1796435117233.jpg',
  deadAsDiskoBanner: '/assets/aistudio/178067801_1823246831169556_4658386335501120748_n_93effdf8.jpg',
  waitingForYou: '/assets/aistudio/LabelWorks-Waiting_for_You_a42674f3.jpg',
  weLove80s90sVol4:
    '/assets/aistudio/910605242_3548658598628362_1313160234489258020__e81762b6.jpg',
  vinylBooth90s:
    '/assets/aistudio/487828546_2925979614229600_7525115534943467817_n_03b697d8.jpg',
  flyerBlueMarlin: '/assets/aistudio/image_ea932baf_2ba285b0.jpg',
  flyerNoName:
    '/assets/aistudio/493320703_2953935594767335_5431847379346517000_n_2853524a.jpg',
  flyerFiestaLoca:
    '/assets/aistudio/907716377_3549313678562854_6231575115309253219_n_a432d21e.jpg',
  flyerUshuaia: '/assets/aistudio/image_399faefd_8ee3f6b2.jpg',
  flyerZooProject: '/assets/aistudio/image_9ee5596f_1d960c77.jpg',
};

export const STUDIO25_SHOP_URL = 'https://payhip.com/Studio25';
export const DEAD_AS_DISKO_BEATPORT_URL =
  'https://www.beatport.com/artist/dead-as-disko/963556';
export const DEAD_AS_DISKO_BEATSTATS_URL =
  'https://www.beatstats.com/artist/dead-as-disko/963556#year-in-review';

export const OFFICIAL_PROFILES: SocialProfile[] = [
  {
    name: 'Spotify',
    note: 'Stream official releases',
    url: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
  {
    name: 'Beatport',
    note: 'Full catalogue · since 2014',
    url: 'https://www.beatport.com/artist/just-dennis/429019',
  },
  {
    name: 'Dead As Disko · Beatport',
    note: 'Dead As Disko artist catalogue on Beatport',
    url: 'https://www.beatport.com/artist/dead-as-disko/963556',
  },
  {
    name: 'BeatStats',
    note: 'Dead As Disko · Year in Review & charts',
    url: 'https://www.beatstats.com/artist/dead-as-disko/963556#year-in-review',
  },
  {
    name: 'Studio 25 Shop',
    note: 'Official Payhip store',
    url: 'https://payhip.com/Studio25',
  },
  {
    name: 'SoundCloud',
    note: 'Sets, edits & previews',
    url: 'https://soundcloud.com/just-dennis',
  },
  {
    name: 'YouTube',
    note: 'Official channel & remixes',
    url: 'https://www.youtube.com/@OfficialJustDennis',
  },
  {
    name: 'Mixcloud',
    note: 'UNWND. mix series',
    url: 'https://www.mixcloud.com/dvanweelden/',
  },
  {
    name: 'Instagram',
    note: '@justdennisibiza',
    url: 'https://www.instagram.com/justdennisibiza/',
  },
  {
    name: 'Facebook',
    note: 'Official artist page',
    url: 'https://www.facebook.com/justdennisibiza',
  },
  {
    name: 'X',
    note: '@justdennisibiza',
    url: 'https://x.com/justdennisibiza',
  },
];

export const DEAD_AS_DISKO_RELEASES: ReleaseItem[] = [
  {
    id: 'show-me-love',
    title: 'Show Me Love (2021 Disco Rework)',
    artists: 'Dead As Disko, Robin S',
    label: 'G*High',
    genre: 'Funky House',
    releaseYear: '2021',
    soundTags: ['Funky House', 'House'],
    chartNote: '#62 Funky House · 248 days',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2732f2dc0698b71023b9572d2ef',
    monogram: 'SM',
    accentHex: '#D4A843',
    spotifyId: '0I61tgez6LyKHjnGWKHVbF',
    spotifyType: 'track',
    previewUrl: 'https://p.scdn.co/mp3-preview/de89f31e9b97018cdb4b3b660b495273643d4aa1',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
    spotifyUrl: 'https://open.spotify.com/track/0I61tgez6LyKHjnGWKHVbF',
  },
  {
    id: 'just-wont-do',
    title: 'Just Wont Do',
    artists: 'Dead As Disko',
    label: 'G*High',
    genre: 'Funky House',
    releaseYear: '2026',
    soundTags: ['Funky House', 'House'],
    chartNote: '#162 Funky House · 50 days',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b27325afbdfbc7dad6b96326fc6e',
    monogram: 'JWD',
    accentHex: '#1C2026',
    spotifyId: '05uCbfNoInX0i8DlYQnObQ',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/0839738435b8644c701c33d7980ac552babec854',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
    spotifyUrl: 'https://open.spotify.com/album/05uCbfNoInX0i8DlYQnObQ',
  },
  {
    id: 'earned-it',
    title: 'Earned It',
    artists: 'Dead As Disko, Miss Arias',
    label: 'G*High',
    genre: 'Dance / Pop',
    releaseYear: '2025',
    soundTags: ['Dance / Pop'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273f7f95c6f878c7fe0195de5d3',
    monogram: 'EI',
    accentHex: '#1E3A5F',
    spotifyId: '5kd8Som76ExUxZmySTAt5t',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/8e667ce139a8043fe193ec55abdf303cbe16e594',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
    spotifyUrl: 'https://open.spotify.com/album/5kd8Som76ExUxZmySTAt5t',
  },
  {
    id: 'destiny',
    title: 'Destiny',
    artists: 'Dead As Disko, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    releaseYear: '2025',
    soundTags: ['House', 'Melodic'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273d0c2e91f9c703c8ed01b6627',
    monogram: 'DS',
    accentHex: '#B88B28',
    spotifyId: '4lnxgzOfS26F6k8UGlxHa0',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/a0b995405b1e268e6aeb80588b878e8aa3f23548',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
    spotifyUrl: 'https://open.spotify.com/album/4lnxgzOfS26F6k8UGlxHa0',
  },
  {
    id: 'baiana',
    title: 'Baiana',
    artists: 'Dead As Disko, 42nd Crew, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    releaseYear: '2024',
    soundTags: ['House', 'Tech House'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273026638505428f351a2bb851c',
    monogram: 'BA',
    accentHex: '#2563EB',
    spotifyId: '7xhegbQtp14L7tOdY8tL0L',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/ca6ac6da311a880fa31165d41d0a0850419803ab',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
    spotifyUrl: 'https://open.spotify.com/album/7xhegbQtp14L7tOdY8tL0L',
  },
];

export interface BeatportTopTrack {
  id: string;
  rank: number;
  title: string;
  artists: string;
  label: string;
  genre: string;
  artworkUrl?: string;
  previewUrl: string;
  songUrl: string;
  beatportUrl: string;
  chartNote?: string;
}

export const DEAD_AS_DISKO_BEATPORT_TOP10: BeatportTopTrack[] = [
  {
    id: 'dad-top-1',
    rank: 1,
    title: 'Show Me Love (2021 Disco Rework)',
    artists: 'Dead As Disko, Robin S',
    label: 'G*High',
    genre: 'Funky House',
    chartNote: '#62 Funky House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2732f2dc0698b71023b9572d2ef',
    previewUrl: 'https://p.scdn.co/mp3-preview/de89f31e9b97018cdb4b3b660b495273643d4aa1',
    songUrl: 'https://open.spotify.com/track/0I61tgez6LyKHjnGWKHVbF',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Show+Me+Love',
  },
  {
    id: 'dad-top-2',
    rank: 2,
    title: 'Just Wont Do',
    artists: 'Dead As Disko',
    label: 'G*High',
    genre: 'Funky House',
    chartNote: '#162 Funky House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b27325afbdfbc7dad6b96326fc6e',
    previewUrl: 'https://p.scdn.co/mp3-preview/0839738435b8644c701c33d7980ac552babec854',
    songUrl: 'https://open.spotify.com/album/05uCbfNoInX0i8DlYQnObQ',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Just+Wont+Do',
  },
  {
    id: 'dad-top-3',
    rank: 3,
    title: 'Earned It',
    artists: 'Dead As Disko, Miss Arias',
    label: 'G*High',
    genre: 'Dance / Pop',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273f7f95c6f878c7fe0195de5d3',
    previewUrl: 'https://p.scdn.co/mp3-preview/8e667ce139a8043fe193ec55abdf303cbe16e594',
    songUrl: 'https://open.spotify.com/album/5kd8Som76ExUxZmySTAt5t',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Earned+It',
  },
  {
    id: 'dad-top-4',
    rank: 4,
    title: 'Destiny',
    artists: 'Dead As Disko, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273d0c2e91f9c703c8ed01b6627',
    previewUrl: 'https://p.scdn.co/mp3-preview/a0b995405b1e268e6aeb80588b878e8aa3f23548',
    songUrl: 'https://open.spotify.com/album/4lnxgzOfS26F6k8UGlxHa0',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Destiny',
  },
  {
    id: 'dad-top-5',
    rank: 5,
    title: 'Baiana',
    artists: 'Dead As Disko, 42nd Crew, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273026638505428f351a2bb851c',
    previewUrl: 'https://p.scdn.co/mp3-preview/ca6ac6da311a880fa31165d41d0a0850419803ab',
    songUrl: 'https://open.spotify.com/album/7xhegbQtp14L7tOdY8tL0L',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Baiana',
  },
  {
    id: 'dad-top-6',
    rank: 6,
    title: 'Fafi',
    artists: 'Dead As Disko, Miss Arias',
    label: 'Mukoko Groove',
    genre: 'Afro House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ba/f1/ea/baf1ea07-aa0f-7561-513f-62d7c9cced37/mzaf_12748584849655965885.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/fafi/1773725754?i=1773725760',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Fafi',
  },
  {
    id: 'dad-top-7',
    rank: 7,
    title: 'Good Feeling (Original Mix)',
    artists: 'Nari, Steve Tosi, Dead As Disko',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/ef/b5/48/efb5482c-ff24-2e28-db77-b630ddbb5abb/mzaf_10692986192416377341.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/good-feeling/1670466396?i=1670466398',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Good+Feeling',
  },
  {
    id: 'dad-top-8',
    rank: 8,
    title: 'Like That (Original Mix)',
    artists: 'Tom Silver, Dead As Disko',
    label: 'G*High',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/22/d1/21/22d12119-2e9b-325f-b3c7-623ccfe2329d/mzaf_4524589170756247961.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/like-that/1708221905?i=1708221910',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Like+That',
  },
  {
    id: 'dad-top-9',
    rank: 9,
    title: 'Wanna See You Work (Original Mix)',
    artists: 'Nari, Steve Tosi, Dead As Disko, Tom Silver',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/5a/06/76/5a0676c8-d553-3072-5342-7d12bc5be5fa/mzaf_6685510311515022263.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/wanna-see-you-work/1682865539?i=1682865540',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+Wanna+See+You+Work',
  },
  {
    id: 'dad-top-10',
    rank: 10,
    title: 'About You Now (Original Mix)',
    artists: 'Nari, Tom Silver, Steve Tosi, Dead As Disko',
    label: 'Acetone',
    genre: 'Funky House',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fd/11/24/fd1124af-3bb2-afcc-3c24-44a26de01963/mzaf_6643236242953472138.plus.aac.p.m4a',
    songUrl: 'https://music.apple.com/us/album/about-you-now/6838863012?i=6838863022',
    beatportUrl: 'https://www.beatport.com/search/tracks?q=Dead+As+Disko+About+You+Now',
  },
];

export const JUST_DENNIS_PRODUCTIONS: ProductionItem[] = [
  {
    id: 'prod-waiting-for-you',
    title: 'Waiting For You',
    credits: 'Brendan Kinsella & Just Dennis · incl. Dubstep Edit',
    styleLabel: 'Melodic · House',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Melodic', 'House'],
    artworkUrl: ASSET_IMAGES.waitingForYou,
    spotifyId: '5mXpfWNQvhzBOoVYpPHghO',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/006339dda8e3ebcc30c9deccca8b1c3f71b0df17',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/5mXpfWNQvhzBOoVYpPHghO',
  },
  {
    id: 'prod-regenerate',
    title: 'Regenerate',
    credits: 'Brendan Kinsella & Just Dennis · Radio & Extended Mixes',
    styleLabel: 'Melodic · House',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Melodic', 'House'],
    youtubeId: 'j0vRtXr6WRg',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273308c6c41cc8bdee96558bda6',
    spotifyId: '3BxzazQJx82nQ9t1j4AOvT',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/6ca12eb708abf12f6415343fcb02566b3f004680',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/3BxzazQJx82nQ9t1j4AOvT',
  },
  {
    id: 'prod-sahara',
    title: 'Sahara',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · Melodic',
    releaseYear: '2026',
    source: 'spotify',
    soundTags: ['Tech House', 'Melodic'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2735901e850e7bdbbe1b5b6f12a',
    spotifyId: '2r3B4cLLMpde4USwW3e1PN',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/702862482fc8347e67e29da38eeb0b7fd11f807f',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/2r3B4cLLMpde4USwW3e1PN',
  },
  {
    id: 'prod-mr-raider',
    title: 'Mr Raider',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · House',
    releaseYear: '2020',
    source: 'spotify',
    soundTags: ['Tech House', 'House'],
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273db538d21d872e32c4de29b6b',
    spotifyId: '6QEI6Nhe5f4KtK6ErIW6A6',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/393f78d825ea0fd42f69187b382fcd3e47f24364',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/6QEI6Nhe5f4KtK6ErIW6A6',
  },
  {
    id: 'prod-mamas-groove',
    title: 'Mamas Groove',
    credits: 'Just Dennis',
    styleLabel: 'Tech House · House',
    releaseYear: '2017',
    source: 'spotify',
    soundTags: ['Tech House', 'House'],
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e1ac420013795c0fd7fc8a34',
    spotifyId: '5fyGx41NudVxgqMex9I6x3',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/86818d5e6ea83267f4f97f3847ce21f657267518',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/5fyGx41NudVxgqMex9I6x3',
  },
  {
    id: 'prod-madrigal-love',
    title: 'From Madrigal With Love',
    credits: 'Just Dennis · incl. Brasco Remix',
    styleLabel: 'House · Melodic',
    releaseYear: '2015',
    source: 'spotify',
    soundTags: ['House', 'Melodic'],
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0283fea08c82a401b774ce4ae2',
    spotifyId: '1LwbhaoQaFX28jY3t9hARH',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/d90d0650ff41545f409499fe0d1a68b9566f01d0',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/1LwbhaoQaFX28jY3t9hARH',
  },
  {
    id: 'prod-this-is-madrigal',
    title: 'This Is Madrigal Ibiza',
    credits: 'Just Dennis',
    styleLabel: 'House · Funky House',
    releaseYear: '2015',
    source: 'spotify',
    soundTags: ['House', 'Funky House'],
    artworkUrl: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e029322bbda0cf200166c639c3a',
    spotifyId: '4H2xuzN9YbUVtad4zLHGKP',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/0216d1bd111738fb01c381f83e242fb198b2cced',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/4H2xuzN9YbUVtad4zLHGKP',
  },
  {
    id: 'prod-do-it-now',
    title: 'Do It Now',
    credits: 'Just Dennis · Original Mix',
    styleLabel: 'House · Tech House',
    releaseYear: '2014',
    source: 'spotify',
    soundTags: ['House', 'Tech House'],
    youtubeId: 'XnbetWVeiQ0',
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e702545857f093409b356197',
    spotifyId: '2uHSiHNacAvgmm7VV6S4jx',
    spotifyType: 'album',
    previewUrl: 'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/album/2uHSiHNacAvgmm7VV6S4jx',
  },
  {
    id: 'prod-oops',
    title: 'Oops!... I Did It Again (Remix)',
    credits: 'Britney Spears · Just Dennis Remix',
    styleLabel: 'Remixes · House',
    source: 'youtube',
    soundTags: ['Remixes', 'House'],
    youtubeId: 'ygd9L0AjlYA',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
  {
    id: 'prod-maniac',
    title: 'Maniac (Just Dennis Remix)',
    credits: 'Just Dennis Remix',
    styleLabel: 'Remixes · Dance / Pop',
    source: 'youtube',
    soundTags: ['Remixes', 'Dance / Pop'],
    youtubeId: '4l2lZZfNPO8',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
  {
    id: 'prod-running',
    title: 'Running Up That Hill (Remix)',
    credits: 'Kate Bush · Just Dennis Remix',
    styleLabel: 'Remixes · Melodic · House',
    source: 'youtube',
    soundTags: ['Remixes', 'Melodic', 'House'],
    youtubeId: 'YxeTgKzWKrk',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
  {
    id: 'prod-africa',
    title: 'Africa (Tropical House Remix)',
    credits: 'Toto · Just Dennis Remix',
    styleLabel: 'Remixes · Funky House',
    source: 'youtube',
    soundTags: ['Remixes', 'Funky House'],
    youtubeId: 'FCaoFcSF4OI',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
    spotifyUrl: 'https://open.spotify.com/artist/4SWUFU2CVAxuLQ2vLAXUst',
  },
];

export const VERIFIED_VIDEOS: VideoItem[] = [
  {
    id: 'oops-remix',
    youtubeId: 'ygd9L0AjlYA',
    title: 'BRITNEY SPEARS – OOPS!... I DID IT AGAIN (JUST DENNIS DEEP HOUSE REMIX)',
    credits: 'Just Dennis Deep House Remix',
    genre: 'Deep House Remix',
    category: 'remixes',
  },
  {
    id: 'maniac-remix',
    youtubeId: '4l2lZZfNPO8',
    title: 'Maniac (Just Dennis Remix)',
    credits: 'Future House / Dance | Flashdance 80s Remake',
    genre: 'Future House · Dance',
    category: 'remixes',
  },
  {
    id: 'regenerate',
    youtubeId: 'j0vRtXr6WRg',
    title: 'REGENERATE',
    credits: 'Brendan Kinsella & Just Dennis',
    genre: 'Melodic · House',
    category: 'originals',
  },
  {
    id: 'do-it-now',
    youtubeId: 'XnbetWVeiQ0',
    title: 'DO IT NOW',
    credits: 'Just Dennis ft Martin Sheen',
    genre: '10 Year Classic · From The Vault',
    category: 'originals',
  },
  {
    id: 'running-up-hill',
    youtubeId: 'YxeTgKzWKrk',
    title: 'Running Up That Hill',
    credits: 'Kate Bush · Just Dennis Deep House Remix',
    genre: 'Deep House Remix',
    category: 'remixes',
  },
  {
    id: 'africa-remix',
    youtubeId: 'FCaoFcSF4OI',
    title: 'Africa',
    credits: 'Toto · Just Dennis Tropical House Remix',
    genre: 'Tropical / Funky House',
    category: 'remixes',
  },
  {
    id: 'i-need-your-love',
    youtubeId: 'RZbp5Yyok74',
    title: 'I Need Your Love (Official Video)',
    credits: 'Dennis & Brendan · Studio 25 Music',
    genre: 'Funky House · Official Video',
    category: 'originals',
  },
  {
    id: 'waiting-for-you-official',
    youtubeId: 'x1iq2---5zA',
    title: 'Waiting For You (Official Video)',
    credits: 'Just Dennis & Brendan Kinsella · Studio 25 Music',
    genre: 'Melodic · Official Video',
    category: 'originals',
  },
  {
    id: 'waiting-for-you-dubstep',
    youtubeId: 'AZL8IXpktLk',
    title: 'Waiting For You (Dubstep Version)',
    credits: 'Just Dennis & Brendan Kinsella · Studio 25 Music',
    genre: 'Dubstep · Official Video',
    category: 'originals',
  },
  {
    id: 'beach-day-lagoon-mix',
    youtubeId: 'LM3P0WWI658',
    title: 'Beach Day Lagoon — Nostalgic Tropical Chill House Mix',
    credits: 'Studio 25 Music · 80s & 90s Remixes (106 min)',
    genre: 'Tropical Chill House Mix',
    category: 'remixes',
  },
  {
    id: 'beach-day-mix',
    youtubeId: 'wgVzhHKC7M0',
    title: 'Beach Day — Tropical Chill House Mix',
    credits: 'Studio 25 Music · Summer Vibes & Deep House Grooves',
    genre: 'Tropical Chill House Mix',
    category: 'remixes',
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'bpm-dance',
    when: 'Late 1990s',
    title: 'BPM Dance',
    summary:
      'Active as an electronic music artist and producer, working under several different artist aliases, connected to BPM Dance — a major dance music record label of that era.',
    detail: 'Early involvement in electronic music production and the dance music industry.',
  },
  {
    id: 'radio',
    when: 'Radio',
    title: "ONLY DJ'S — Fresh FM",
    summary:
      'A weekly Friday radio programme, developed in collaboration with BPM Dance and part of the late-1990s electronic dance music scene.',
    detail: 'Weekly live broadcast sets shaping Dutch and European dance culture.',
  },
  {
    id: 'ibiza',
    when: 'Ibiza',
    title: 'International DJ Career',
    summary: 'Approximately 12 years of living and working in Ibiza.',
    detail:
      'Additional performances across international festivals, beach clubs, club events, and private venues.',
    venues: [
      'Ushuaïa Ibiza (The Tower)',
      'Amnesia Ibiza',
      'Blue Marlin Ibiza',
      'The Zoo Project Ibiza',
      'Guarana Ibiza',
      'No Name Beachclub',
      'Madrigal',
      'Nassau Beach',
    ],
  },
  {
    id: 'dead-as-disko',
    when: 'Project',
    title: 'Dead As Disko',
    summary:
      'An important part of the artist’s musical history, featuring Dead As Disko releases including Show Me Love — Dead As Disko feat. Robin S.',
    detail: 'Achievements and catalogue figures as reported by the artist.',
  },
];

export const CAREER_FLYERS: FlyerItem[] = [
  {
    id: 'ushuaia-be-crazy',
    title: 'Be Crazy! Ibiza',
    venue: 'Ushuaïa Ibiza · The Tower',
    period: 'Playa d’en Bossa',
    imageUrl: ASSET_IMAGES.flyerUshuaia,
  },
  {
    id: 'zoo-project',
    title: 'The Zoo Project Ibiza',
    venue: 'Old Abandoned Zoo · Ibiza',
    period: 'Open Air & Club',
    imageUrl: ASSET_IMAGES.flyerZooProject,
  },
  {
    id: 'blue-marlin-peppermint',
    title: 'Blue Marlin Ibiza',
    venue: 'Peppermint Clubbing · Barbarossa',
    period: 'Aug 2013',
    imageUrl: ASSET_IMAGES.flyerBlueMarlin,
  },
  {
    id: 'no-name-ibiza',
    title: 'No Name No Shame',
    venue: 'Beachclub No Name Ibiza',
    period: 'Playa d’en Bossa',
    imageUrl: ASSET_IMAGES.flyerNoName,
  },
  {
    id: 'guarana-fiesta-loca',
    title: 'Fiesta Loca',
    venue: 'Guarana · Marina Santa Eulalia',
    period: 'Every Tuesday',
    imageUrl: ASSET_IMAGES.flyerFiestaLoca,
  },
];

export const DEAD_AS_DISKO_STATS = [
  { value: '1.17M+', label: 'Spotify streams reported' },
  { value: '5+ yrs', label: 'Beatport chart presence' },
  { value: '#1', label: 'Funky House chart' },
  { value: '2025', label: 'Malta awards recognition' },
  { value: '23', label: 'Releases in the project' },
];

export const PRIMARY_AFFILIATIONS = [
  {
    name: 'Studio 25',
    description: 'Music production, artist development and entertainment.',
  },
  {
    name: 'TWNTY5 Records',
    description: 'Electronic dance music record label.',
  },
  {
    name: 'Funky Gorilla Records',
    description: 'Electronic and house music record label.',
  },
];

export const ADDITIONAL_LABELS = [
  'Relex Music',
  'Peppermint Clubbing Records',
  'B8 Records',
];

export const GENRE_MARQUEE = [
  'Tech House',
  'House',
  'Melodic',
  'Dance/Pop',
  'Funky House',
  'Remixes',
  'Amsterdam',
  'Ibiza',
  'Worldwide',
];

export const NOTABLE_VENUES: { name: string; location: string }[] = [
  { name: 'Amnesia', location: 'Ibiza' },
  { name: 'Ushuaïa (The Tower)', location: 'Ibiza' },
  { name: 'Blue Marlin', location: 'Ibiza' },
  { name: 'The Zoo Project', location: 'Ibiza' },
  { name: 'Guarana', location: 'Marina Santa Eulalia · Ibiza' },
  { name: 'No Name Beachclub', location: "Playa d'en Bossa · Ibiza" },
  { name: 'Madrigal', location: 'Ibiza' },
  { name: 'Nassau Beach', location: "Playa d'en Bossa · Ibiza" },
  { name: 'Viva Ibiza Festival', location: 'Festival' },
  { name: 'La Troya Ibiza', location: 'Amsterdam Edition' },
  { name: 'Solar Festival', location: 'Festival · Netherlands' },
  { name: 'Mysteryland', location: 'Festival · Netherlands' },
];

export const SHORT_PRESS_BIO = `JUST DENNIS is an international DJ and music producer whose journey in electronic dance music began in the late 1990s. With approximately 12 years living and performing in Ibiza at venues including Amnesia, Blue Marlin, Guarana, Madrigal and Nassau Beach, alongside his radio history with ONLY DJ'S on Fresh FM, his signature style spans the spectrum of modern House music—from the driving rhythms of Tech House and Melodic House to the vibrant, vocal-driven energy of Funky House and Dance-Pop, alongside dynamic remixes. His musical journey also includes Dead As Disko, the collaboration behind the internationally successful release "Show Me Love," featuring the legendary Robin S. With years of experience, JUST DENNIS continues to evolve his sound and identity as a DJ and producer, seamlessly blending the foundational influences of Amsterdam and Ibiza with the pulse of the global electronic music scene.`;

export const SHORT_FLYER_BIO_50 = `International DJ and producer JUST DENNIS blends years of experience across Amsterdam and Ibiza club heritage into hypnotic Tech House, Melodic House, Funky House, Dance-Pop, and official remixes. Performed at Amnesia, Ushuaïa, Blue Marlin, The Zoo Project, Guarana, Madrigal, and Nassau Beach, and co-creator of Dead As Disko ("Show Me Love" feat. Robin S).`;

export const FULL_PRESS_BIO_180 = `JUST DENNIS is an international DJ and music producer with years of experience in electronic dance music. Beginning in the late 1990s during the BPM Dance era and hosting the weekly Friday radio broadcast ONLY DJ'S on Fresh FM, he honed a distinct feel for groove, rhythm, and club architecture from early vinyl booths to contemporary digital stages.

Living and working in Ibiza for approximately 12 years, JUST DENNIS became embedded in the island's leading nightlife circuit, performing at iconic venues including Ushuaïa (The Tower), Amnesia, Blue Marlin, The Zoo Project, Guarana, No Name Beachclub, Madrigal, and Nassau Beach alongside international festival bookings.

His signature sound seamlessly bridges Tech House, Melodic House, Funky House, Dance-Pop, and bespoke club remixes. Alongside his solo catalogue, his work includes Dead As Disko—the collaboration behind the internationally acclaimed "Show Me Love" featuring Robin S, exceeding 1.17M+ Spotify streams and reaching #1 on Beatport's Funky House chart—as well as Brendan & Dennis and Island Kings for further musical experiments. Operating through Studio 25 and TWNTY5 Records, JUST DENNIS brings Amsterdam-forged precision and Ibiza sunset-to-late-night energy to dancefloors worldwide.`;

export const PRESS_PHOTO_PACK = [
  {
    filename: '01_JUST_DENNIS_Club_LED_Booth.jpg',
    url: ASSET_IMAGES.heroStage,
    title: 'Club Booth & LED Lighting',
  },
  {
    filename: '02_JUST_DENNIS_Viva_Ibiza_Festival.jpg',
    url: ASSET_IMAGES.boothCrowdPOV,
    title: 'Viva Ibiza Festival · Booth POV',
  },
  {
    filename: '03_JUST_DENNIS_La_Troya_Ibiza_Amsterdam.jpg',
    url: ASSET_IMAGES.laTroyaIbiza,
    title: 'La Troya Ibiza · Amsterdam',
  },
  {
    filename: '04_JUST_DENNIS_Festival_Stage_Landscape.jpg',
    url: ASSET_IMAGES.liveFestival,
    title: 'Festival Stage & Crowd',
  },
  {
    filename: '05_JUST_DENNIS_Waterfront_Booth.jpg',
    url: ASSET_IMAGES.liveWaterfront,
    title: 'Waterfront DJ Booth',
  },
  {
    filename: '06_JUST_DENNIS_Club_CloseUp.jpg',
    url: ASSET_IMAGES.liveClubBooth,
    title: 'Club Booth Energy',
  },
  {
    filename: '07_JUST_DENNIS_Editorial_Portrait.jpg',
    url: ASSET_IMAGES.bioLimestone,
    title: 'Editorial Portrait',
  },
  {
    filename: '08_JUST_DENNIS_Vinyl_Booth_Archive.jpg',
    url: ASSET_IMAGES.vinylBooth90s,
    title: 'Vinyl Booth Archive',
  },
];

export interface CompilationAlbum {
  id: string;
  title: string;
  year: string;
  label?: string;
  featuredTrack?: string;
  previewUrl?: string;
  albumUrl: string;
}

export const COMPILATION_ALBUMS: CompilationAlbum[] = [
  {
    id: 'comp-music-fashion-3',
    title: 'Music & Fashion (The Deep-House Shows), Vol. 3',
    year: '2023',
    label: 'Elements of Life',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    albumUrl:
      'https://open.spotify.com/search/Music%20%26%20Fashion%20(The%20Deep-House%20Shows)%2C%20Vol.%203',
  },
  {
    id: 'comp-summer-feeling-4',
    title: 'Summer Feeling (Deep-House Highlights), Vol. 4',
    year: '2023',
    label: 'WMG',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c7/b6/1d/c7b61d02-c1cd-8da1-711e-ceff0d63f255/mzaf_2914231470286269996.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1784506374?i=1784506395',
  },
  {
    id: 'comp-go-deep-3',
    title: 'Go Deep, Vol. 3',
    year: '2023',
    featuredTrack: 'From Madrigal With Love (Brasco Remix)',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview116/v4/5f/92/3f/5f923fa5-7369-796c-c2fe-fc74704b0212/mzaf_16636147646521278478.plus.aac.p.m4a',
    albumUrl:
      'https://music.apple.com/us/album/from-madrigal-with-love-brasco-remix/1679469551?i=1679469773',
  },
  {
    id: 'comp-anytime-deep-house-3',
    title: 'Anytime Is Deep-House Time, Vol. 3',
    year: '2023',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/05/5d/5d/055d5d77-24d1-f15e-e73f-ab22fc3f8dde/mzaf_1946625937845544767.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1661607063?i=1661607143',
  },
  {
    id: 'comp-ibiza-winter-2023',
    title: 'Ibiza Winter Island 2023 (The Deep-House Edition)',
    year: '2022',
    featuredTrack: 'From Madrigal With Love · Just Dennis',
    previewUrl:
      'https://p.scdn.co/mp3-preview/d90d0650ff41545f409499fe0d1a68b9566f01d0',
    albumUrl:
      'https://music.apple.com/us/album/ibiza-winter-island-2023-the-deep-house-edition/1670395591',
  },
  {
    id: 'comp-deep-house-atmosphere-3',
    title: 'Deep-House Atmosphere, Vol. 3',
    year: '2022',
    label: 'Urban GorillazY',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/cf/59/b9/cf59b903-3232-7448-960b-e06231391bda/mzaf_107901156968855052.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1611660525?i=1611660538',
  },
  {
    id: 'comp-i-am-deep-house-3',
    title: 'I Am Deep-House (Groovy Shakers), Vol. 3',
    year: '2021',
    label: 'Urban GorillazY',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/cc/15/6fcc1539-78df-0dcd-09be-3201f8ec9d9c/mzaf_10577147039893176867.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/1587264171?i=1587264182',
  },
  {
    id: 'comp-a-deeper-love-2',
    title: 'A Deeper Love, Vol. 2',
    year: '2018',
    featuredTrack: 'From Madrigal With Love · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/0f/b1/80/0fb1800b-c483-1d39-5759-bd3018a9c200/mzaf_4357229557422095990.plus.aac.p.m4a',
    albumUrl:
      'https://music.apple.com/us/album/from-madrigal-with-love/1802926348?i=1802926350',
  },
  {
    id: 'comp-this-is-ibiza',
    title: 'This Is Ibiza',
    year: '2015',
    featuredTrack: 'This Is Madrigal Ibiza · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music3/v4/7f/9c/43/7f9c436e-e261-a9d7-0f88-b12212868d80/mzaf_3715587711456337733.plus.aac.p.m4a',
    albumUrl:
      'https://music.apple.com/us/album/this-is-madrigal-ibiza/952827622?i=952827627',
  },
  {
    id: 'comp-treasures-deep-4',
    title: 'Treasures Of The Deep, Pt. 4',
    year: '2014',
    label: 'Poolside Recordings',
    featuredTrack: 'Do It Now · Just Dennis',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/Music4/v4/2a/79/94/2a79948a-035d-dcd9-d6eb-336e2d86cabe/mzaf_4600460729612816003.plus.aac.p.m4a',
    albumUrl: 'https://music.apple.com/us/album/do-it-now/921239149?i=921239158',
  },
];

export interface LiveSetItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  soundcloudUrl: string;
  trackId: string;
  artworkUrl: string;
}

export interface BookableFormatItem {
  id: string;
  title: string;
  description: string;
  soundcloudUrl: string;
}

export const BOOKABLE_FORMATS: BookableFormatItem[] = [
  {
    id: 'format-sunset-beach',
    title: 'Sunset & Beach Club',
    description: 'Funky, melodic and tropical house for golden hour into night.',
    soundcloudUrl: 'https://soundcloud.com/just-dennis/just-dennis-promo-mix',
  },
  {
    id: 'format-club-festival',
    title: 'Club & Festival',
    description: 'Tech house and peak time house built for a full dancefloor.',
    soundcloudUrl: 'https://soundcloud.com/just-dennis/just-dennis-promo-mix',
  },
  {
    id: 'format-classics-party',
    title: 'Classics Party',
    description: "80s and 90s anthems everyone knows, mixed for today's dancefloor.",
    soundcloudUrl: 'https://soundcloud.com/just-dennis/recording-2024-11-24-155344',
  },
];

export interface SelectedReleaseItem {
  id: string;
  title: string;
  credits: string;
  meta: string;
  artworkUrl?: string;
  previewUrl?: string;
  spotifyUrl: string;
  beatportUrl: string;
}

export const SELECTED_RELEASES: SelectedReleaseItem[] = [
  {
    id: 'show-me-love',
    title: 'Show Me Love (2021 Disco Rework)',
    credits: 'Dead As Disko, Robin S',
    meta: 'G*High · Funky House · 2021',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b2732f2dc0698b71023b9572d2ef',
    previewUrl: 'https://p.scdn.co/mp3-preview/de89f31e9b97018cdb4b3b660b495273643d4aa1',
    spotifyUrl: 'https://open.spotify.com/track/0I61tgez6LyKHjnGWKHVbF',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
  },
  {
    id: 'prod-do-it-now',
    title: 'Do It Now',
    credits: 'Just Dennis · Original Mix',
    meta: 'House · Tech House · 2014',
    artworkUrl: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e702545857f093409b356197',
    previewUrl: 'https://p.scdn.co/mp3-preview/4dd3b4e445d4d2b3e4111cf55a281c771587739e',
    spotifyUrl: 'https://open.spotify.com/album/2uHSiHNacAvgmm7VV6S4jx',
    beatportUrl: 'https://www.beatport.com/artist/just-dennis/429019',
  },
  {
    id: 'destiny',
    title: 'Destiny',
    credits: 'Dead As Disko, Miss Arias',
    meta: 'Mukoko Groove · Afro House · 2025',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273d0c2e91f9c703c8ed01b6627',
    previewUrl: 'https://p.scdn.co/mp3-preview/a0b995405b1e268e6aeb80588b878e8aa3f23548',
    spotifyUrl: 'https://open.spotify.com/album/4lnxgzOfS26F6k8UGlxHa0',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
  },
  {
    id: 'baiana',
    title: 'Baiana',
    credits: 'Dead As Disko, 42nd Crew, Miss Arias',
    meta: 'Mukoko Groove · Afro House · 2024',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273026638505428f351a2bb851c',
    previewUrl: 'https://p.scdn.co/mp3-preview/ca6ac6da311a880fa31165d41d0a0850419803ab',
    spotifyUrl: 'https://open.spotify.com/album/7xhegbQtp14L7tOdY8tL0L',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
  },
  {
    id: 'earned-it',
    title: 'Earned It',
    credits: 'Dead As Disko, Miss Arias',
    meta: 'G*High · Dance / Pop · 2025',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b273f7f95c6f878c7fe0195de5d3',
    previewUrl: 'https://p.scdn.co/mp3-preview/8e667ce139a8043fe193ec55abdf303cbe16e594',
    spotifyUrl: 'https://open.spotify.com/album/5kd8Som76ExUxZmySTAt5t',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
  },
  {
    id: 'just-wont-do',
    title: 'Just Wont Do',
    credits: 'Dead As Disko',
    meta: 'G*High · Funky House · 2026',
    artworkUrl: 'https://i.scdn.co/image/ab67616d0000b27325afbdfbc7dad6b96326fc6e',
    previewUrl: 'https://p.scdn.co/mp3-preview/0839738435b8644c701c33d7980ac552babec854',
    spotifyUrl: 'https://open.spotify.com/album/05uCbfNoInX0i8DlYQnObQ',
    beatportUrl: DEAD_AS_DISKO_BEATPORT_URL,
  },
];

export const HOMEPAGE_VIDEOS: VideoItem[] = [
  {
    id: 'regenerate',
    youtubeId: 'j0vRtXr6WRg',
    title: 'REGENERATE',
    credits: 'Brendan Kinsella & Just Dennis',
    genre: 'Melodic · House',
    category: 'originals',
  },
  {
    id: 'do-it-now',
    youtubeId: 'XnbetWVeiQ0',
    title: 'DO IT NOW',
    credits: 'Just Dennis ft Martin Sheen',
    genre: '10 Year Classic · From The Vault',
    category: 'originals',
  },
  {
    id: 'i-need-your-love',
    youtubeId: 'RZbp5Yyok74',
    title: 'I Need Your Love (Official Video)',
    credits: 'Dennis & Brendan · Studio 25 Music',
    genre: 'Funky House · Official Video',
    category: 'originals',
  },
  {
    id: 'waiting-for-you-official',
    youtubeId: 'x1iq2---5zA',
    title: 'Waiting For You (Official Video)',
    credits: 'Just Dennis & Brendan Kinsella · Studio 25 Music',
    genre: 'Melodic · Official Video',
    category: 'originals',
  },
  {
    id: 'oops-remix',
    youtubeId: 'ygd9L0AjlYA',
    title: 'BRITNEY SPEARS: OOPS!... I DID IT AGAIN (JUST DENNIS DEEP HOUSE REMIX)',
    credits: 'Just Dennis Deep House Remix',
    genre: 'Deep House Remix',
    category: 'remixes',
  },
  {
    id: 'africa-remix',
    youtubeId: 'FCaoFcSF4OI',
    title: 'Africa: Toto (JUST DENNIS Tropical House Remix)',
    credits: 'Toto · Just Dennis Tropical House Remix',
    genre: 'Tropical / Funky House',
    category: 'remixes',
  },
];

export const LIVE_SETS: LiveSetItem[] = [
  {
    id: 'live-set-promo-mix',
    title: 'JUST DENNIS Promo Mix',
    subtitle: 'Official Promoter Showcase Mix',
    tag: 'Promo Mix',
    description:
      'Signature JUST DENNIS sound for sunset beach venues, clubs and festival stages.',
    soundcloudUrl: 'https://soundcloud.com/just-dennis/just-dennis-promo-mix',
    trackId: '2446857954',
    artworkUrl: 'https://i1.sndcdn.com/artworks-b0g5NXw7oikoFHs7-N5oDQg-t500x500.jpg',
  },
  {
    id: 'live-set-we-love-80s-90s-vol-5',
    title: "We Love 80's & 90's Volume 5",
    subtitle: 'Live Set · Classics & Dancefloor Anthems',
    tag: 'Live Set',
    description:
      "A live set full of the 80's and 90's classics you know, the ones you forgot you loved, and the ones that still fill the dancefloor every single time.",
    soundcloudUrl: 'https://soundcloud.com/just-dennis/recording-2024-11-24-155344',
    trackId: '2450513994',
    artworkUrl: 'https://i1.sndcdn.com/artworks-o8v1mlGsRJn7WWWc-6v8rWA-t500x500.jpg',
  },
];
