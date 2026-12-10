# CLAUDE.md

Guidance for Claude when working in this project.

## What this is

A showcase (pitch) website for **Nighat's Outlet**, a bridal dress and jewellery shop in Johannesburg,
South Africa. It is a sample built to win the client, so visual quality matters more than anything:
it must feel like a luxury editorial bridal magazine, never a generic template. UI only: no backend,
no state library.

## Stack (do not swap)

- **Vite** + **React 19** (plain JSX, no TypeScript)
- **Tailwind CSS v4** via `@tailwindcss/vite` (no `tailwind.config.js`; tokens live in CSS)
- **GSAP** with ScrollTrigger, SplitText, DrawSVGPlugin, Flip, plus `@gsap/react` (`useGSAP`)
- **Lenis** smooth scroll, driven by the GSAP ticker
- **`react-router`** (v8). The user explicitly asked for `react-router`, **not `react-router-dom`**.
  Import `BrowserRouter`, `Link`, `NavLink`, `Routes`, `Route`, `useLocation`, `useSearchParams` from `'react-router'`.

## Commands

```bash
npm run dev      # dev server (host: true, so it is reachable from a phone on the LAN)
npm run build    # must pass before calling work done
npm run preview
```

## Project map

| Concern | Location |
| --- | --- |
| Design tokens: colours (light + dark), fonts, type scale, spacing, easing | top of `src/index.css` |
| Editorial CSS primitives (`.wrap`, `.label`, `.t-hero`, `.t-h1`, `.btn`, `.field`, `.img-frame`, `.outline-text`) | `src/index.css` `@layer components` |
| **All image URLs** (single source) + `img()` / `srcSet()` helpers | `src/data/images.js` |
| Collection items + categories | `src/data/collection.js` |
| Business details (placeholders), nav, `whatsappLink()` | `src/data/site.js` |
| GSAP plugin registration, `MQ` media queries, `padMasks()` | `src/lib/gsap.js` |
| Lenis provider / `useLenis()` | `src/lib/SmoothScroll.jsx` |
| Theme provider / `useTheme()` (persists to localStorage `nighat-theme`) | `src/lib/Theme.jsx` |
| Routes, page-transition curtain, `usePageTransition().enterDelay()` | `src/components/Layout.jsx` |
| Reveal + parallax primitives: `SplitReveal`, `FadeUp`, `Figure`, `Drift`, plus `Eyebrow` (section marker) and `Caption` (editorial image caption) | `src/components/Motion.jsx` |
| Custom scrollbar (fine pointers) | `src/components/Scrollbar.jsx` |
| Scroll-velocity skew on `[data-skew]` (Figures have it by default) | `src/components/Layout.jsx` |
| Animated SVG line art: `RingsMotif`, `FloralMotif`, `PaisleyMotif`, `NeedleMotif`, `VineMotif`, `Ornament` | `src/components/Motifs.jsx` |
| Cursor, magnetic wrapper, marquee, lightbox, header, footer | `src/components/` |
| Home page sections | `src/components/home/` |
| Pages | `src/pages/` |

## Rules to keep

**Theming**
- Every colour, font, size and spacing value comes from a CSS variable in `src/index.css`.
  Never hard-code hex colours in components; use Tailwind token utilities (`bg-bg`, `text-ink`,
  `text-gold-text`, `bg-blush`, `border-line`...) or `var(--c-...)`.
- Both themes must work. Default is **light** (ivory, blush, champagne gold, charcoal text).
  Dark theme is set by `data-theme="dark"` on `<html>`. Check new UI in both.
- Use `--c-gold-text` (not `--c-gold`) for small gold text, for contrast.
- Gradients are tokens too (`--grad-page`, `--grad-blush`, `--grad-band`, `--grad-footer`, `--grad-gold`, `--grad-mega`, `--grad-card`)
  with utility classes `.bg-grad-*` and `.text-gradient-gold`. The user likes gradients; dark mode must stay warm, never flat black.

**Images**
- Add new image URLs only to `src/data/images.js`, then reference `IMAGES.key`. Never inline URLs elsewhere.
- Always reserve layout space (aspect ratio on the frame) so ScrollTrigger positions stay correct.
- Give meaningful `alt` text; decorative images get `alt=""`.
- Before adding an Unsplash ID, confirm it exists (HTTP 200) and look at it: IDs from memory are often wrong.

**Animation**
- Wrap GSAP in `useGSAP` with `gsap.matchMedia()` and the `MQ.motion` condition so
  `prefers-reduced-motion` users get static, fully visible content. Never hide content with CSS
  and rely on JS to reveal it.
- Animate transforms, opacity and clip-path only (60fps). No layout-property tweens.
- When tweening `clip-path`, use `fromTo` with explicit `inset(...)` values on both ends (GSAP cannot
  interpolate to `none`).
- SplitText with `mask` clips large or italic Bodoni glyphs: call `padMasks(split)` (in `onSplit`).
- Content above the fold that animates on load should use `onMount` / `enterDelay()` so it waits for the
  page curtain to lift.
- Horizontal pinned sections use the `distance = track.scrollWidth - innerWidth` pattern with
  `invalidateOnRefresh`; under reduced motion the track falls back to native horizontal scroll.
- After layout changes (filters, etc.) call `ScrollTrigger.refresh()`.
- Lock scroll for overlays with `lenis.stop()` / `lenis.start()` and `body.style.overflow`.

**Interaction and accessibility**
- Custom cursor and magnetic effects only on `(hover: hover) and (pointer: fine)`; touch keeps the native cursor.
- `data-cursor="view"` on an element shows the "View" cursor; `data-cursor-label` changes the word.
- Wrap magnetic content in `<Magnetic>` and mark the inner content with `data-magnetic-inner`.
- Keep the skip link, visible focus styles, focus traps in dialogs, Escape to close, and labelled form fields.

**Design direction**
- Avoid standard text-left / image-right blocks. Prefer overlapping images, oversized Bodoni Moda type,
  asymmetric 12-column placements, arches, outlined numerals and gold line art.
- Fonts: **Fraunces at weight 300** (display; italics for emphasis) and Jost (body). Do not go back to Bodoni Moda or other
  high-contrast Didones: the user found their hairlines unreadable. Any element using `.t-h1/.t-h2/...` gets the display font.
- **Never set text over a busy photo.** Only the hero and full-bleed quote photos carry text, and only with a dark overlay.
  Elsewhere headlines sit on clean background beside images.
- **Avoid a Shopify/catalogue look**: no pill filter chips, no name-left / category-right product rows, no uppercase
  tracked labels everywhere. Use `Eyebrow` markers `(01) —— Name`, stacked `Caption`s, typographic filters (words with a
  gold underline), text links with arrows, and editorial interludes (quotes, motifs, CTAs) in the white space.
- Layout offsets must be positive only (no negative margins under captions), so captions are never covered.
- Mobile-first: the client demo happens on a phone. Check 390px width for overlaps, clipped text and
  horizontal overflow (`document.documentElement.scrollWidth` must equal `innerWidth`).

**Content honesty**
- The area is confirmed: **Ormonde, Johannesburg, 2091**. Street, phone, WhatsApp number and email in `src/data/site.js` are placeholders.
- Do not invent testimonials, reviews, statistics, founding years or quotes attributed to real people.
- The enquiry form is UI only and must say so; it sends nothing.

## Dev server note

Vite refuses to start a second dev server for this project (`vite:command-lock`). If the user may already be running
`npm run dev` on 5173, test against that server instead of starting another, and never leave a background server running.

## Verifying changes

1. `npm run build` passes.
2. Check the page at desktop (1440px) and phone (390px) widths, light and dark, and with reduced motion.
3. No console errors.
