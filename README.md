# portfolio

Personal portfolio landing page, implemented from a Figma design.

Live at **https://athuljomon.github.io/portfolio**

## Stack

Create React App (`react-scripts` 5.0.1) · TypeScript · Tailwind CSS 3.2 · React Router 6.

## Running it

```bash
npm install
npm start        # http://localhost:3000
npm run build    # production bundle in build/
```

## Design notes

Built from the Figma frame `Main Screen option 3 → Desktop - 1` (node `15:39`), a 1440×1024
canvas. The two frames in that file are the same screen at two points in the headline's
marquee animation, not two separate screens.

Layout offsets are expressed as ratios of the 1440×1024 frame and type is set with `clamp()`,
so the page scales fluidly below the design width while holding the composition.

**Typography.** Tektur, a techno face with chopped corners, at its narrowest width
(`.font-condensed`, 75%): weight 900 for the headline and links, 700 for small text. It replaces the
condensed Helvetica Neue in the Figma file. All type is slanted; Tektur has no italic, so browsers
slant the upright.

**Phones.** Below 640px the headline and menu use their own larger scale, and links are at least
44px tall for touch. Full-height pages use `.min-h-viewport` rather than `min-h-screen`, so a
phone browser's toolbar doesn't cover the bottom of the page.

**Motion.** `Wallpaper.tsx` is a 12 second SVG loop at 12 drawings a second, so it stays sharp at
any zoom. The figure and hills in `landscapeArt.ts` are traced from `public/landscape.png`. With
`prefers-reduced-motion` the wallpaper shows one still and the marquee stops.

## Structure

```
src/
├── App.tsx                 routes
├── navItems.json           the four sections: nav links, routes and emitted pages
├── index.css               Tailwind + .font-condensed utility + reduced-motion guard
├── components/
│   ├── Marquee.tsx         seamless infinite headline
│   ├── NavLinks.tsx        /dev /usr /etc /about
│   ├── Wallpaper.tsx       animated SVG backdrop
│   └── landscapeArt.ts     the figure and hills as vector shapes
└── pages/
    ├── Home.tsx            the Figma frame
    ├── NotFound.tsx        catch-all for unknown addresses
    └── Placeholder.tsx     stub for the four sections
```

`Placeholder.tsx` is not from the Figma — the file only specifies the landing frame, so it
exists purely so the nav links resolve. Replace it as each section gets designed.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to
GitHub Pages.

Pages has no SPA rewrite, so `npm run build` ends with `scripts/emit-route-pages.js`, which
copies the built `index.html` to a page for each route in `src/navItems.json`. Those routes load
directly with a 200; any other address gets `404.html` and a 404.
