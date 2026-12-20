# Mosaic Labs website: the full makeover (branch `full-makeover`)

## 1. In one sentence
A mobile-first marketing site for Mosaic Labs, a data-as-a-service company in Ahmedabad. It tells the company's story in chapters, from scattered information to structured data, and ends with a 64-second film drawn entirely in code.

## 2. Simple explanation
Picture a jigsaw puzzle tipped out on a table. The hero shows everything Mosaic Labs does, on any kind of data, as you scroll. Six raw items land as a messy pile: a speech clip, a drone photo, a scanned form, a support chat, a meter log and street video (collect). They straighten and clean up: noise removed, a duplicate photo stamped and dropped, the form de-skewed, a phone number masked, a gap in the meter log filled and flagged (preprocess). Each gets its annotation: speakers and a transcript, a box round a pothole, form fields, the chat's intent, a spike, a tracked person (label). A panel grows out of the chat card: a person compares two LLM answers, flags the one that made up a detail, picks the other and rates it (human feedback). Finally every card shrinks into a row of `your_dataset/`, with a datasheet, consent records, a QA report and output formats (deliver). The last frame links to each service below. The rest of the site explains each part:

1. **What we provide:** the five services (collection, annotation and labelling, preprocessing, human feedback for LLMs, custom real-world datasets), each with what you get and when you need it.
2. **One record, end to end:** an example: a single electricity bill is acquired, cleaned, structured and delivered, shown on screen as you scroll.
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
          ├─ HeroJourney  (client) scroll progress → frame(p): raw data → dataset, all five services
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
1. `app/page.tsx` wraps the hero copy in `<HeroJourney>`. The copy sits in one column (sticky on desktop); the story sits in a tall track (250svh on phones, 320svh on desktop) with a sticky stage inside it, so the stage stays pinned while the track scrolls past.
2. A passive `scroll` listener schedules one `requestAnimationFrame`. Inside it, progress `p` = how far the track has moved past the stage's sticky top, divided by the scrollable run, clamped to 0..1. Nothing is drawn while the track is off screen.
3. `frame(p)` in `components/HeroJourney.tsx` is a pure function: from `p` it returns every value on screen. Six cards live in a 2 × 3 grid on a 400 × 500 stage. Each card has a pile pose (offset and turn) and a thumbnail pose (a row of the final dataset); `p` moves it between them. Inside each card, parts are tagged in the markup: `data-raw` (fades as cleaning runs), `data-clean` (appears) and `data-label` (the annotations, staggered per card). The feedback panel scales up out of the chat card.
4. `paint(p)` writes those values as SVG attributes and inline opacity (about 70 nodes, found once on mount). The caption and the step bar are React state, updated only when their index changes.
5. Story beats, by `p`: 0 the pile · 0.2 preprocess (waveform de-noised, blur and skew to zero, duplicate dropped, phone number masked, gap flagged) · 0.38 labels appear card by card · 0.56 the LLM feedback panel (answer A flagged as made up, B preferred, four stars, second review) · 0.8 the cards shrink into `your_dataset/` rows · 0.91 output formats · 0.95 links to the five services.
6. The step bar (Collect, Preprocess, Label, Feedback, Deliver) scrolls smoothly to that part of the story. "Skip to services" jumps past it.
7. Accessibility: the SVG is labelled by a screen-reader-only list of all five captions; under `prefers-reduced-motion` the track is not pinned and the finished frame is drawn, and the steps redraw their frame instantly instead of scrolling. Without JavaScript a `<noscript>` rule unpins it and the opening pile shows.
8. Why it stays smooth on phones (measured at 4× CPU throttle, 390 px, 3× pixel density: 95th-percentile frame went from 50 ms to 16.7 ms):
   - **No scaling of text while it animates.** Scaling an SVG group makes Chrome re-shape every glyph inside it on every frame. Cards settle by moving and turning only, the feedback panel slides in, and cards hide their text (unreadable at thumbnail size anyway) while they shrink.
   - **Write only what changed.** `paint()` keeps the last value written to each node and skips identical writes, because any SVG attribute write makes Chrome lay out the drawing again.
   - **Hidden means `display: none`.** Parts at opacity 0 are taken out of layout, and start that way in the HTML. That also cut first-load layout work by about a third (Lighthouse mobile TBT 390 ms → about 110 ms).
9. Why no rupee sign in the hero: "₹" sits outside Inter's Latin subset, so drawing it loads an extra 84 KB font file. The speech card says "Teen hazaar" instead.

### Film pipeline
`lib/film.ts:drawFilm` is a pure function of time `t` (0–64s). `components/FilmStage.tsx` runs it live at `/film`. With `?render` added, it exposes `window.__film.frame(t)` instead. `scripts/render-film.cjs` opens that page in headless Chromium, grabs 1,920 frames (30 fps) as JPEG, speaks the 12 narration lines in `scripts/film-narration.json` with Kokoro-82M (open-source, Apache 2.0; voice `af_heart`, a warm, conversational female voice) through `scripts/tts-kokoro.py`, and has ffmpeg place each line at its start time. The result is `public/story/mosaic-story.mp4` (H.264 + AAC, 2 MB). The script refuses to finish if a spoken line would overrun its scene. It also writes and `poster.jpg` (the opening frame at 4.6s, so the poster never gives away the ending). Because each frame is drawn at its exact timestamp, no frames are ever dropped.

### State
There is no database. The only server code is `app/api/contact/route.ts`. State lives in a few places:
- Menu, sheet and active step: React `useState`.
- Hero progress: derived from `scrollY`.
- Easter eggs: a class on `<html>`.
- The form: validated by `lib/contact.ts:parseContact` in the browser and again on the server, then sent through the Resend email API.

## 4. Design system and the brief

### Colour: warm page, as in the original site
The palette is the original site's (commit `e92b395`): white `#ffffff`, parchment `#e5ded2`, parchment-soft `#f7f5f0` as the page, charcoal `#272727` as ink, and burgundy `#4d111c` and amber `#ffb502` as accents. The greys come from the same file (`#5a564e`, `#cfc6b7`), so every neutral sits on parchment's hue (about 38°) and the whole page reads as one warm family. The old tertiary grey `#827d73` failed contrast for small text (3.9:1), so it is darkened to `#6b665c`.

Parchment draws the hairline rules and the film's "warm room". Amber is never used as text on light backgrounds. `--amber-ink #8a5d00` (5.3:1) is used for that instead.

Measured contrast:

| Pair | Ratio |
|---|---|
| ink on page | 13.7:1 |
| slate on page | 6.7:1 |
| muted on page | 5.2:1 |
| white on burgundy | 14.9:1 |
| amber on night | 8.4:1 |

### Type
The original site's faces:
- **Plus Jakarta Sans** (600, tight tracking) for headlines.
- **Inter** for UI and body text.
- **JetBrains Mono** only for real data values.

All three are loaded with `next/font/google`: self-hosted at build time, Latin subset only, no layout shift, no blocking `@import`. (The makeover's Japanese serif, Shippori Mincho, and its subset files in `app/fonts/` are gone.)

### Japanese principles → UI decisions
| Principle | Applied as |
|---|---|
| Kanso (simplicity) | Navigation cut to 4 links + 1 action; 7 pipeline stages became 4; ~5.5k lines removed |
| Fukinsei (asymmetry) | 5/7 and 7/5 grids, never 6/6; the tilted opening pile; one dark room among light pages |
| Shibui (quiet beauty) | Warm neutrals from parchment; amber covers under 5% of any screen; hairline rules instead of shadows |
| Shizen (naturalness) | All motion eases out; spring returns on magnetic buttons; parallax clamped to ±36px |
| Yugen (suggestion) | The logo is never shown whole at first: it assembles as you scroll, and in the film only at the end |
| Datsuzoku (break routine) | Easter eggs: type "mosaic" or long-press the logo for a grid x-ray; type "json" to see the page as data; click the logo 5× to scatter it; tap the fallen tile on the 404; the hero is a story you scrub; console note |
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
The home page follows Freytag's arc: exposition (hero: the whole service, on any data) → the offer (what we provide) → rising action (method, one example) → climax (the promise) → falling action (domains, field) → resolution (film, logo whole) → call (closing). The client is the hero of the story and Mosaic is the guide. The film retells the same arc in 64 seconds.

### Micro-motion: what was pruned and tuned
- **Cursor:** the ring used to animate every frame forever. Now it stops when settled, the native cursor stays visible, and it hides over inputs.
- **Reveals:** they move 18px with a 640ms ease-out, never a bounce. Staggered children are 70ms apart, capped at 8.
- **Header:** tucks away while you scroll down and returns on any upward scroll. It is anchored during page transitions.
- **Canvases:** they still pause off-screen (`useCanvas`). The decorative canvases were replaced by static SVG that moves only on hover.
- **Magnetic pull:** ±6px with a spring return. It never moves text away from the pointer.

## 4b. DocPrep, launched like a car model
Car launches follow a fixed order: the unveil on a dark stage, the hero film, three headline figures, the design story, the exploded view of the drivetrain, the spec sheet, and performance figures with fine print. `/products/docprep` follows the same order:
1. **Unveil:** the name in giant type on the dark stage.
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

## 4d. Domain pages, written as outreach pitches
`/domains/energy`, `/domains/voice-ai`, `/domains/visual-data` and `/domains/document-scanning` each stand alone, so one link can go in an outreach email. All four come from one template (`app/domains/[slug]/page.tsx`) and one data file (`lib/domains.ts`), in a fixed pitch order:
1. Who it is for, the promise, the problem in one paragraph, and "Start with a sample".
2. **The problem:** three pains the buyer already feels.
3. **What we deliver:** a spec list (inputs, checks, traceability, outputs).
4. **How we work:** four steps.
5. **Proof:** only where it exists. Document scanning shows DocPrep's measured scores; voice AI links to Audio Stories. Energy and visual data have none yet, so they show none.
6. **Who it is for**, then **How to start:** sample, then a pilot dataset, then a fixed quote.

Each page sets Open Graph title and description, so the pitch shows in email and chat link previews. The old URLs `/solutions`, `/voice-data` and `/infrastructure-data` redirect permanently (`next.config.ts`), so links already sent keep working.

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
- `components/HeroJourney.tsx`: the hero: raw data to a finished dataset through all five services, scrubbed by scroll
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
- `components/MiniCanvases.tsx`: hero canvases for the voice and visual pitch pages
- `app/domains/page.tsx`, `app/domains/[slug]/page.tsx`, `lib/domains.ts`: domain index and the four outreach pitch pages
- `lib/film.ts`: film script and renderer
- `lib/palette.ts`: colour constants for canvas
- `lib/nav.ts`: navigation items
- `lib/logo.ts`: the logo paths (unchanged)
- `scripts/render-film.cjs`, `scripts/tts-kokoro.py`: records the film and speaks its narration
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
3. **Why a scroll listener and not CSS scroll-driven animations?** The story needs about 70 coordinated parts, a caption that follows them, and step links that jump to a point. One pure `frame(p)` gives all three from a single number, runs in every browser (scroll timelines are still missing in some), and costs about 70 attribute writes per frame.
4. **Does the parallax hurt mobile performance?** It is disabled below 768px and under reduced motion, clamped to ±36px, rAF-throttled, and skips off-screen elements.
5. **How are errors handled?** The pages are static. Client effects guard against missing nodes. Film font loading uses `allSettled`, so a missing fallback face cannot block rendering.
6. **Where are secrets and auth?** One secret: `RESEND_API_KEY`, stored as a Vercel environment variable and read only by `app/api/contact/route.ts`. It never reaches the browser. There is no login.
7. **How is accessibility covered?** Skip link, visible amber focus ring, 44px targets, `aria-current` in nav, `inert` on closed sheets, and Esc closes everything. All text is 5.2:1 or higher. Both films are narrated: every word of the story film is also on screen, and the DocPrep film has captions burned in.
8. **Complexity of the core logic?** Hero: O(70 nodes) per frame. Film: O(tiles + 70 noise dots) per frame. Reveal: one IntersectionObserver for the whole page.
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

## Search and link previews

Every page calls `pageMeta()` in `lib/schema.ts` with a path, title and description. It returns the canonical URL, Open Graph and Twitter tags, so the three never drift apart. Next.js replaces rather than merges `openGraph` between layout and page, which is why each page sets the full block. Keep descriptions under 155 characters or Google cuts them. Domain pages use `summary` from `lib/domains.ts` for this, not the longer `lede`.

`public/og.png` (1200x630) is the image shown when a link is shared. `app/sitemap.ts` and `app/robots.ts` tell crawlers what to read. Structured data (organisation, breadcrumbs, FAQs) is added with `components/JsonLd.tsx`. The 32-character `.txt` file in `public/` is the IndexNow key: it proves we own the domain when we tell Bing a page changed, so do not delete it.

`/privacy` describes what the site collects today: contact form details only, with no cookies or analytics. Update it before adding any tracker, cookie or new form.
