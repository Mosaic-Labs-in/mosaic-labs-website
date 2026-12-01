# Mosaic Labs website: the full makeover (branch `full-makeover`)

## 1. In one sentence
A mobile-first marketing site for Mosaic Labs, a data-as-a-service company in Ahmedabad. It tells the company's story in chapters, from scattered information to structured data, and ends with a 64-second film drawn entirely in code.

## 2. Simple explanation
Picture a jigsaw puzzle tipped out on a table. When you arrive, the nine tiles of the Mosaic logo are scattered, one of them amber. That amber tile stands for *your* problem. As you scroll, the tiles slide into place and become the logo. The rest of the site explains how that happens:

1. **Pieces:** what real-world information looks like (scans, photos, voice notes).
2. **One record, four steps:** a single electricity bill is acquired, cleaned, structured and delivered, shown on screen as you scroll.
3. **The promise (dark room):** every number is digit-perfect or flagged, never guessed.
4. **Four domains:** energy, voice AI, visual data and document scanning.
5. **Our products:** DocPrep, presented like a new car model.
6. **In the field:** the AMC waste-route project.
7. **The film (warm room):** the whole story in one minute.
8. **Close:** "Bring us the problem."

Pressing "Bring us a problem" opens a short form. Pressing Send delivers it straight to the Mosaic inbox, with your address set as the reply-to. If sending is ever unavailable, the form keeps your message and offers Gmail, your mail app or a copy button, so a message can never vanish.

## 3. How it works (technical)

### Architecture
```
app/layout.tsx  (fonts, Header, Footer, ConsultationProvider, SiteEffects)
 └─ app/template.tsx  <ViewTransition>  → page cross-fade on every route change
     └─ app/<route>/page.tsx  (server components; static HTML at build)
          ├─ HeroMosaic   (client) scroll → tile transforms
          ├─ Specimen     (client) IntersectionObserver → active step → record view
          ├─ VideoPlayer  (client) poster + play button, then native controls (story film, DocPrep film)
          ├─ ProductCards (server) every product in PRODUCTS on its dark stage; home + /products
          ├─ EpisodePlayer (client) four audio episodes, full mix or voices only, on /products/audio-stories
          ├─ Compare      (client) before/after slider on /products/docprep
          ├─ Glyphs       (server) SVG domain glyphs + AMC route map
          └─ Blocks/Closing (server) PageHero, Points, Closing CTA
SiteEffects (client, one per app): reveal, stagger, parallax, magnetic, context cursor
EasterEggs  (client, one per app): x-ray, page-as-JSON, logo scatter
lib/film.ts  drawFilm(ctx, t, size, fonts)  ← pure; used live at /film and by scripts/render-film.cjs
```

### One interaction traced: scrolling the hero
1. `app/page.tsx` renders `<HeroMosaic/>`. On the server, `pose(i, 0)` in `components/HeroMosaic.tsx` writes each tile's scattered transform inline, so the first paint is already correct.
2. On the client, a passive `scroll` listener schedules one `requestAnimationFrame`. Inside it, `p = scrollY / (0.55 × viewport height)` is clamped to 0..1.
3. `pose(i, p)` eases `p` (cubic in-out). It then interpolates translate, rotate, scale and fill-opacity for each tile and writes them to `style.transform`. The amber "problem" tile starts 15% later than the others, so it lands last.
4. Once `p > 0.97`, the `is-whole` class is added. In CSS, the amber tile turns burgundy and the outlines fade, so the finished logo is exactly the brand mark.
5. **Idle scatter:** after 45 seconds with no scroll, tap, key or mouse move, and only while the hero is on screen, the tiles drift back apart over about 5 seconds. The next interaction pulls them together in about 0.8 seconds.
6. Under `prefers-reduced-motion`, `apply(1)` runs once and nothing moves.

### Film pipeline
`lib/film.ts:drawFilm` is a pure function of time `t` (0–64s). `components/FilmStage.tsx` runs it live at `/film`. With `?render` added, it exposes `window.__film.frame(t)` instead. `scripts/render-film.cjs` opens that page in headless Chromium, grabs 1,920 frames (30 fps) as JPEG, speaks the 12 narration lines in `scripts/film-narration.json` with Piper (a local text-to-speech voice, the same one as the DocPrep film), and has ffmpeg place each line at its start time. The result is `public/story/mosaic-story.mp4` (H.264 + AAC, 2 MB). The script refuses to finish if a spoken line would overrun its scene. It also writes and `poster.jpg` (the opening frame at 4.6s, so the poster never gives away the ending). Because each frame is drawn at its exact timestamp, no frames are ever dropped.

### State
There is no database. The only server code is `app/api/contact/route.ts`. State lives in a few places:
- Menu, sheet and active step: React `useState`.
- Hero progress: derived from `scrollY`.
- Easter eggs: a class on `<html>`.
- The form: validated by `lib/contact.ts:parseContact` in the browser and again on the server, then sent through the Resend email API.

## 4. Design system and the brief

### Colour: cool page, warm accent (colour-wheel derivation)
Burgundy `#4d111c`, amber `#ffb502` and parchment `#e5ded2` are unchanged. Amber sits at about 43° on the colour wheel, and its complement is about 222°. White and charcoal were re-shaded toward 222° to give mist `#f1f3f6` and ink `#22252b`, so the neutrals recede and the two warm accents carry all the emphasis. Burgundy and amber are near-analogous warm partners.

Parchment appears in exactly one place: the film's "warm room" (fukinsei, deliberate asymmetry). Amber is never used as text on light backgrounds. `--amber-ink #8a5d00` (5.8:1) is used for that instead.

Measured contrast:

| Pair | Ratio |
|---|---|
| ink on mist | 13.8:1 |
| slate on mist | 6.8:1 |
| muted on mist | 4.8:1 |
| white on burgundy | 14.9:1 |
| amber on night | 9.6:1 |

### Type
- **Shippori Mincho** (Japanese Mincho serif) is the voice: headlines.
- **Instrument Sans** is the work: UI and body text.
- **JetBrains Mono** is used only for real data values.

Fonts are loaded with `next/font`: self-hosted, no layout shift, no blocking `@import`. Shippori Mincho is a Japanese face that Google serves as ~120 files per weight; loading it from Google preloaded all of them (7.7 MB per page). `app/fonts/` holds its Latin glyphs merged and subset with fontTools into one 13 KB file per weight (the font is SIL OFL, which permits this). Measured on a phone viewport: home page 7.7 MB to 336 KB, stylesheet 100 KB to 10 KB gzipped.

### Japanese principles → UI decisions
| Principle | Applied as |
|---|---|
| Kanso (simplicity) | Navigation cut to 4 links + 1 action; 7 pipeline stages became 4; ~5.5k lines removed |
| Fukinsei (asymmetry) | 5/7 and 7/5 grids, never 6/6; tilted "pieces"; one warm room among cool pages |
| Shibui (quiet beauty) | Cool neutrals; amber covers under 5% of any screen; hairline rules instead of shadows |
| Shizen (naturalness) | All motion eases out; spring returns on magnetic buttons; parallax clamped to ±36px |
| Yugen (suggestion) | The logo is never shown whole at first: it assembles as you scroll, and in the film only at the end |
| Datsuzoku (break routine) | Easter eggs: type "mosaic" or long-press the logo for a grid x-ray; type "json" to see the page as data; click the logo 5× to scatter it; tap the fallen tile on the 404; idle hero scatter; console note |
| Seijaku (stillness) | Section spacing up to 176px; reduced-motion users get a completely still site |

### Laws of UX (Yablonski, O'Reilly): where each one is applied
| Law | Implementation |
|---|---|
| Jakob's law | Conventional header, native `<video>` controls after play, a familiar bottom sheet on phones |
| Fitts's law | Every target ≥44px; magnetic buttons enlarge the effective target; mobile CTA sits in the thumb zone |
| Hick's law | 4 nav items; 5 domain chips; 3 format tabs |
| Miller's law / chunking | 4 pipeline steps, 3 ledger rows, 4 domains; long copy split into points |
| Doherty threshold | 1.45s blocking intro removed; interactions respond in 160–320ms; static HTML |
| Aesthetic-usability | One consistent token system; no ad-hoc inline styles |
| Peak-end rule | Peak: the dark "digit-perfect" room. End: the film, then one clear "Bring us the problem" |
| Serial position | Most important actions first and last in nav, page and film |
| Von Restorff | Only the flagged value and the "problem" tile are amber |
| Law of common region | Ledger rows, cases and points sit in shared containers |
| Proximity / similarity / uniform connectedness | Steps sit with their record; the route line connects the bins |
| Prägnanz | The logo itself is the hero image: simple forms, read at once |
| Goal-gradient | Method progress bar (4 segments); the video controls show film progress |
| Zeigarnik effect | Scattered tiles invite you to finish them by scrolling |
| Tesler's law | The form writes the email for you; the complexity is absorbed by the site |
| Postel's law | The form requires only name, email and a sentence; if sending fails it falls back to Gmail, mail app or copy |
| Occam's razor / Pareto | Deleted DataRiver, PipelineLoop, Intro, Cards, WorkBanner and 5 unused canvases |
| Parkinson's law | The form has 6 fields, 2 of them chips |
| Cognitive load / selective attention | One idea per chapter; the cursor label says exactly what a click does |

### Munari, *Design as Art*
The book's core lessons, as applied here:
- Design for use, not decoration.
- "To complicate is easy, to simplify is difficult."
- Show how a thing is made.

The site follows these through the specimen record (you watch the data being made), the x-ray easter egg (it reveals the grid and rhythm), and the film published as live code at `/film`.

### Storytelling structure
The home page follows Freytag's arc: exposition (hero) → conflict (pieces) → rising action (method) → climax (the promise) → falling action (domains, field) → resolution (film, logo whole) → call (closing). The client is the hero of the story and Mosaic is the guide. The film retells the same arc in 64 seconds.

### Micro-motion: what was pruned and tuned
- **Cursor:** the ring used to animate every frame forever. Now it stops when settled, the native cursor stays visible, and it hides over inputs.
- **Reveals:** they move 18px with a 640ms ease-out, never a bounce. Staggered children are 70ms apart, capped at 8.
- **Header:** tucks away while you scroll down and returns on any upward scroll. It is anchored during page transitions.
- **Canvases:** they still pause off-screen (`useCanvas`). The decorative canvases were replaced by static SVG that moves only on hover.
- **Magnetic pull:** ±6px with a spring return. It never moves text away from the pointer.

## 4b. DocPrep, launched like a car model
Car launches follow a fixed order: the unveil on a dark stage, the hero film, three headline figures, the design story, the exploded view of the drivetrain, the spec sheet, and performance figures with fine print. `/products/docprep` follows the same order:
1. **Unveil:** the name in giant Mincho, settling from wide tracking.
2. **Hero film:** `docprep-film.mp4`, narrated, with captions burned in.
3. **Headline figures:** 7× against plain OCR, 90% of values traced, 2.95 s per page.
4. **The client problem:** 28 words.
5. **Solution and architecture:** 28 words, plus an exploded view In → Front → Core → Back → Out.
6. **Before/after:** a slider across a synthetic passport and ID card.
7. **Why it matters:** six bullets.
8. **Spec sheet:** ten rows.
9. **Benefits realised:** six measured figures on the dark stage.

Every figure comes from the product repository's `reports/dev_scorecard.md`, `reports/locked/` and `docs/REPORT.md`. The page no longer carries footnotes (removed on request); the product card keeps one line naming the development test set. The film still states the held-out score and that the safety targets are not met yet. The client's name is deliberately absent everywhere.

## 4c. Audio Stories, the second product
`/products/audio-stories` refines the earlier one-client pitch site into a product page in the same launch order as DocPrep, minus the film. The pitch's team bios, demo-licensing note, personal contact card and client name are left out; the call to action is the site's own contact sheet.
1. **Unveil:** name, tagline, and the episode player in place of a film. Four episodes (English thriller, Hindi mystery, Hindi romance micro-drama, English kids' bedtime). One `<audio>` element; the *Voices only* switch swaps to the dry voice track at the same timestamp, so a listener hears what the sound design adds. Files load only on play (`preload="none"`).
2. **Figures:** 72 h free pilot, 30 min of finished audio a day, 2 languages.
3. **Client problem** and **solution** (26–27 words each); six stations shown as the same exploded view, grouped Write → Perform → Finish.
4. **Why it matters** (six bullets), **spec sheet** (ten rows), **benefits realised** (six figures), **rate card** (five packages, prices excluding GST).

Products live in `PRODUCTS` in `lib/products.ts`; adding a product is one entry there plus its page. A product without a screenshot gets a fixed SVG waveform on its card.

## 5. Tech stack and why
| Choice | Why | Alternative rejected |
|---|---|---|
| Next.js 16 App Router (existing) | Static HTML for every route, native ViewTransition | A rewrite in Astro: not worth the churn |
| React `<ViewTransition>` + `template.tsx` | Page transitions with zero dependencies; header stays anchored | Framer Motion: +40 KB for one effect |
| Plain CSS with tokens | One file, mobile-first, no build step | Tailwind: the design here is token-driven, not utility-driven |
| Canvas + rAF for the film | Deterministic, tiny (code), and renders to a real video | AI-generated video: off-brand, costly, not editable |
| H.264 + AAC MP4 | Plays in every browser, including older iOS Safari; 2 MB for 64s | VP9 WebM: smaller, but not universal on iOS |
| Route handler + Resend API (plain `fetch`) | Real delivery, no new dependency, reply-to set to the visitor | Form SaaS: another vendor holding leads; SMTP via nodemailer: needs a mailbox password |

## 6. Folder map
- `app/globals.css`: the whole design system (589 lines, was 2,647)
- `app/layout.tsx`: fonts, header/footer, skip link
- `app/template.tsx`: page transitions
- `app/page.tsx`: home story; the other `app/*/page.tsx` are subpages; `app/film/page.tsx` is the live film (noindex)
- `components/HeroMosaic.tsx`: scroll-assembled logo
- `components/Specimen.tsx`: the method chapter (one bill, four steps)
- `components/VideoPlayer.tsx`: poster, play button, then native controls
- `components/ProductCard.tsx`, `Compare.tsx`, `EpisodePlayer.tsx`: product cards, before/after slider, audio episode player
- `app/products/page.tsx`, `app/products/docprep/page.tsx`, `app/products/audio-stories/page.tsx`: products list and the two launch pages
- `lib/products.ts`: `PRODUCTS` (card data for each product), DocPrep figures and their source notes
- `public/products/docprep/`: DocPrep film (H.264, 2:34, 10 MB), poster, before/after images
- `public/products/audio-stories/`: four episodes, each as full mix and voices-only MP3 (about 10 MB in all)
- `components/FilmStage.tsx`: live canvas player plus the render hook
- `components/SiteEffects.tsx`: reveal, stagger, parallax, magnetic, context cursor
- `components/EasterEggs.tsx`: x-ray (type "mosaic" or long-press the logo), page-as-JSON (type "json" or the x-ray bar), logo scatter
- `components/LostMark.tsx`: the 404's fallen tile; tap it back into place
- `app/api/contact/route.ts`, `lib/contact.ts`: contact form endpoint and its validation
- `components/Glyphs.tsx`: domain glyphs and the AMC route map
- `components/Blocks.tsx`, `Closing.tsx`: shared page sections
- `components/Consultation.tsx`: the "bring us the problem" sheet
- `components/MiniCanvases.tsx`: the two domain-page hero canvases (recoloured)
- `lib/film.ts`: film script and renderer
- `lib/palette.ts`: colour constants for canvas
- `lib/nav.ts`: navigation items
- `lib/logo.ts`: the logo paths (unchanged)
- `scripts/render-film.cjs`: records the film
- `public/story/`: the rendered film and its poster

## 7. Run, test, deploy
```bash
npm install
npm run dev                 # http://localhost:3000
npm run typecheck && npm run build
# re-render the film after editing lib/film.ts (server must be running):
npm run build && npm start &
PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core FFMPEG=/path/to/ffmpeg npm run film
```
Environment variables: `RESEND_API_KEY` (required for direct sending), `CONTACT_TO` (default mosaiclabs17@gmail.com), `CONTACT_FROM` (default `onboarding@resend.dev`; use an address on a domain verified in Resend). Deploy: Vercel, `vercel.json`.

Verification done on this branch:
- `tsc` and `next build` are clean.
- Headless Chromium at 390×844 and 1440×900: no console errors, no horizontal scroll on any route.
- Menu, sheet, video playback (readyState 4, duration 64s), x-ray egg and navigation were all exercised by script.

## 8. Limits and next steps
- **Contact form needs `RESEND_API_KEY`:** without it the form uses its fallback (Gmail, mail app, copy). There is no rate limit; add a Vercel Firewall rule on `/api/contact` if spam appears. The hidden honeypot field stops simple bots.
- **Field notes are short:** they need real numbers (route kilometres saved, documents processed) once the client approves them.
- **View transitions are progressive:** Firefox without support simply swaps pages.

## 9. Questions a developer will ask
1. **Why draw the film in code instead of editing a video?** The film reuses the real logo paths and brand tokens, so it is always on-brand. It is 30 KB of code, and changing one line re-renders it. The same function gives a live version at `/film`.
2. **How do frames stay in sync during render?** Each frame is computed for an exact `t = i / 30`, not captured in real time. Slow machines produce the same video, just more slowly.
3. **Why a scroll listener and not CSS scroll-driven animations?** Scroll-timeline support is still uneven (Safari and Firefox gaps). One rAF-throttled listener writing 9 transforms is cheap and works everywhere.
4. **Does the parallax hurt mobile performance?** It is disabled below 768px and under reduced motion, clamped to ±36px, rAF-throttled, and skips off-screen elements.
5. **How are errors handled?** The pages are static. Client effects guard against missing nodes. Film font loading uses `allSettled`, so a missing fallback face cannot block rendering.
6. **Where are secrets and auth?** One secret: `RESEND_API_KEY`, stored as a Vercel environment variable and read only by `app/api/contact/route.ts`. It never reaches the browser. There is no login.
7. **How is accessibility covered?** Skip link, visible amber focus ring, 44px targets, `aria-current` in nav, `inert` on closed sheets, and Esc closes everything. All text is 4.8:1 or higher. Both films are narrated: every word of the story film is also on screen, and the DocPrep film has captions burned in.
8. **Complexity of the core logic?** Hero: O(9) per frame. Film: O(tiles + 70 noise dots) per frame. Reveal: one IntersectionObserver for the whole page.
9. **Why is the native cursor still visible?** Hiding it costs usability (Jakob's law) and breaks for some assistive setups. The ring adds context ("Play", "Trace", "Open") without replacing the real pointer.
10. **How does the contact form work?** The browser validates with `parseContact`, then POSTs JSON to `/api/contact`. The route validates again, rejects bodies over 20 KB and the honeypot, and calls Resend with the visitor as reply-to. A 400 shows the error inline; any other failure shows the Gmail / mail app / copy fallback with the message intact. `npm run test:contact` checks that invalid input is rejected.
11. **What would you change with more time?** Add an MP4 source, a voiceover, real metrics in the field notes, and Playwright tests in CI for the menu, sheet and film.
12. **How do I change a colour?** Edit the token in `app/globals.css :root` and the matching constant in `lib/palette.ts`. Re-render the film if the change affects it.

## 10. Glossary
- **rAF:** `requestAnimationFrame`; runs code once per screen refresh.
- **IntersectionObserver:** browser API that reports when an element enters the viewport.
- **View Transitions API:** browser API that animates between two DOM states, such as two pages.
- **Token:** a named design value (a colour, a space size) reused everywhere.
- **VP9 / WebM:** an open video codec and its container format.
- **Poster:** the still image a video shows before it plays.
- **`inert`:** HTML attribute that makes hidden UI unfocusable and unclickable.
- **Reduced motion:** the OS setting users choose to minimise animation; the site honours it fully.
- **Fukinsei, Kanso, and the others:** the Japanese aesthetic principles in section 4.
