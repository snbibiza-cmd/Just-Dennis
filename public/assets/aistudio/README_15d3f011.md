# JUST DENNIS — Official Artist Website

Premium, responsive one-page artist site for **JUST DENNIS**, international DJ and music
producer (Amsterdam → Ibiza → Worldwide, 25+ years).

Static site: HTML5 + CSS3 + vanilla JS. No build step, no frameworks, no backend.
Only external dependency is Google Fonts (Inter Tight + Instrument Serif, with
system-font fallbacks).

## Entry paths
| Path | Purpose |
|---|---|
| `index.html` | The entire one-page site |
| `css/style.css` | All styling; design tokens at the top under `:root` |
| `js/main.js` | Mobile menu, sticky nav, scroll progress, scrollspy, reveal-on-scroll |

## Structure (matches the 7-item navigation)
| # | Section | ID | Contents |
|---|---|---|---|
| 01 | Home | `.hero` | Name, role, route line, tagline, Spotify + Bookings CTAs, artist photo slot, genre marquee |
| 02 | Music | `#music` | Dead As Disko catalogue (5 releases), solo placeholders (4), Listen & Follow block |
| 03 | About | `#about` | Full biography + at-a-glance facts (light editorial band) |
| 04 | Career | `#career` | Timeline: late 1990s/BPM Dance → Radio → Ibiza → Dead As Disko; performance concepts; affiliations |
| 05 | DJ Mixes | `#mixes` | UNWND. by JUST DENNIS feature + episode slots |
| 06 | Videos | `#videos` | Three video slots + YouTube channel link |
| 07 | Contact | `#contact` | Bookings/enquiries, email slot, service list, social CTAs |

### Music section — preserved as supplied
Per the brief, `#music` keeps its id, both catalogue blocks, the five Dead As Disko
releases, the collaborator lines and the card structure. Metadata is carried over
verbatim and attached to the correct releases:

- Show Me Love Feat. Robin S — Richard Grey, Robin S, Dead As Disko —
  `G*High · #62 Funky House · 248 days`
- Just Wont Do — Richard Grey, Dead As Disko — `G*High · #162 Funky House · 50 days`
- Earned It — Richard Grey, Dead As Disko, Miss Arias — `Dance / Pop`
- Destiny — Dead As Disko, Miss Arias — `Afro House`
- Baiana — Dead As Disko, 42nd Crew, Miss Arias — `Afro House`

## Design direction
- Dark editorial palette (`--bg #0a0908`), accent `--accent #ff5c2b`, secondary `--accent-2 #ffb03a`.
- One light cream band (`.about`, `--paper`) for typographic contrast mid-page.
- Oversized display type, tight letter-spacing, serif italic accents.
- Animations limited to a genre marquee, nav pulse, hover lifts and a short
  reveal-on-scroll; all disabled under `prefers-reduced-motion`.
- Responsive: hero 2-col → 1-col at 900px; release grid auto-fill → 2-up under 760px
  → 1-up under 360px. Verified no horizontal overflow at 390px.

## Official links integrated
Spotify, Beatport, YouTube, Instagram, Facebook, SoundCloud, Mixcloud and X — in the
footer, in context (Music → Listen & Follow, Mixes → Mixcloud/SoundCloud, Contact →
Instagram/X) and in the JSON-LD `sameAs` array.

## SEO
Descriptive title and meta description, canonical URL, Open Graph + Twitter card tags,
semantic landmarks and heading order, and `MusicGroup` JSON-LD with genre, description
and all eight verified profiles.

## Data / storage
None. Purely static: no tables, no database, no forms, visitor-free. Nothing to migrate.

## ⚠ Outstanding content — placeholders in place, nothing invented
The brief forbids inventing release titles, collaborators, residencies, dates, awards,
charts, artwork or video IDs. Where source material wasn't supplied, the site shows an
explicit labelled slot instead of fabricating content.

| Location | Placeholder | Needed |
|---|---|---|
| Hero | dashed "Artist photograph" slot | official press image |
| Music ×5 | `Artwork pending` tiles (CSS-generated) | genuine Dead As Disko release artwork |
| Music ×4 | `[Release Title]` / `[Label] · [Year]` | four solo titles, labels, years |
| Music | per-release links note | official Beatport release URLs (only the artist-level URL is used) |
| Mixes | Ep. 001–003 `[Episode title]` / "Awaiting link" | episode titles + Mixcloud/SoundCloud URLs |
| Contact | `[Email address to be supplied]` | booking / management email |

**Resolved:** the Videos section is now populated with seven genuine videos from
`@OfficialJustDennis`. Every ID was independently verified (each thumbnail resolves to a
real image whose on-screen text matches its title) before being embedded — no IDs were
inferred:

| Video | Artist / credit | Type |
|---|---|---|
| REGENERATE | Brendan Kinsella & Just Dennis | Collaboration, Melodic House / EDM |
| DO IT NOW | Just Dennis ft Martin Sheen | Original, 10 Year Classic |
| What Does Christmas Mean To You? | Brendan & Dennis | Collaboration |
| Oops!... I Did It Again | Britney Spears · Just Dennis Deep House Remix | Official remix |
| Maniac | Just Dennis Remix | Official remix, Future House |
| Running Up That Hill | Kate Bush · Just Dennis Deep House Remix | Official remix |
| Africa | Toto · Just Dennis Tropical House Remix | Official remix |

### Swapping in real artwork
Cover art tiles are 1:1 boxes — drop in a square image and delete the decorative spans:

```html
<div class="art">
  <img src="images/show-me-love.jpg" alt="Show Me Love cover art" loading="lazy" width="600" height="600">
</div>
```

Remove `.art-mark` / `.art-note`, keep real alt text. For the hero photo, replace the
`.photo-slot-frame` contents with `<img src="images/just-dennis.jpg" alt="JUST DENNIS">`.
No base64 images anywhere.

### Videos — click-to-play, no upfront iframes
Each card is a facade: a real YouTube thumbnail (`i.ytimg.com`, lazy-loaded) plus a
`data-video-id` attribute. `js/main.js` swaps in a `youtube-nocookie.com` iframe only when
the card is clicked, so the page loads no YouTube iframes up front. The card is still a
real link to the watch URL, so middle-click / open-in-new-tab work normally. To add a
video, copy any card and change the `data-video-id`, `href`, thumbnail URL and text.

> Note: video titles and credits are reproduced as published on the channel. The three
> "Originals & Collaborations" entries are grouped by credit, not labelled as new original
> productions — the brief forbids implying releases that aren't confirmed.

## Verification performed
- Console capture: clean (only the preview iframe's own sandbox notice).
- Desktop (1280px): hero, nav row, all five music cards + metadata, Spotify embed,
  store links, light About band legibility, career timeline, venue pills, stat tiles,
  affiliations, mixes, videos, contact, footer — all rendered and inspected.
- Mobile (390px): `scrollWidth === clientWidth` (no horizontal overflow, no page-wide
  sideways scroll); nav collapsed to brand + hamburger; 2-up release grid;
  mixes/episodes/contact/footer wrap cleanly. Video caption spacing checked
  numerically: labels sit inside their frames and card headings start below them (an
  apparent overlap in a downscaled screenshot was a false positive).
- Videos (desktop + mobile): all 7 thumbnails load real artwork and fill their 16:9
  frames, play overlays render, both groups correct (3 originals/collab + 4 remixes),
  1 column on mobile with no clipping. Click-to-play verified: `iframes=0` before the
  click, `iframes=1` after, with the correct nocookie embed URL and title, and the page
  URL unchanged (no navigation).

## Remaining work
1. Supply the content in the table above; replace placeholders (artwork, four solo
   titles, UNWND. episodes, booking email).
2. Add real Open Graph image once artwork exists (`og:image`).
3. Not yet hosted-deployed — preview only. Deployment requires explicit authorisation.
