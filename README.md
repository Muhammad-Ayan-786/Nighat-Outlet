# Nighat's Outlet: showcase site

Bridal couture and fine jewellery, Johannesburg. Editorial concept site built with
React + Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText, DrawSVG, Flip), Lenis and React Router.

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (also exposed on your LAN for phone testing)
npm run build      # production build in dist/
npm run preview
```

To demo on a phone: run `npm run dev`, then open the "Network" URL Vite prints, on a phone
connected to the same Wi-Fi.

## Where things live

| What | File |
| --- | --- |
| Colours, fonts, type scale, spacing, easing (light + dark) | `src/index.css` (top of file) |
| Every image URL | `src/data/images.js` |
| Collection items and categories | `src/data/collection.js` |
| Address, phone, WhatsApp number, hours, socials | `src/data/site.js` |
| GSAP setup, reduced-motion queries | `src/lib/gsap.js` |
| Smooth scroll (Lenis) | `src/lib/SmoothScroll.jsx` |
| Theme toggle state | `src/lib/Theme.jsx` |
| Page transitions + routes | `src/components/Layout.jsx` |
| Custom cursor / magnetic buttons | `src/components/Cursor.jsx`, `Magnetic.jsx` |
| Animated SVG line art (rings, rose, paisley, needle, vine) | `src/components/Motifs.jsx` |
| Reusable reveals, parallax images | `src/components/Motion.jsx` |

## Before going live

- **Contact details in `src/data/site.js` are placeholders** (address, phone, WhatsApp number, email).
- Copy is sample copy written for the pitch; review it with the client.
- Photography is from Unsplash (free to use under the Unsplash licence); swap in the client's own shoots when available.
- The enquiry form is UI only and sends nothing. Wire it to a form service or API when needed.

## Accessibility and motion

- `prefers-reduced-motion: reduce` turns off smooth scrolling, scroll-scrubbed animation, page curtains and
  pinned sections (they become native swipeable rows). All content is visible without animation.
- Touch and coarse pointers keep the native cursor; magnetic effects are disabled there.
- Skip link, focus management on route change, focus-trapped lightbox and menu (Escape closes), labelled form fields.
