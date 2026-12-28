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

**Typography.** The design specifies Helvetica Neue Condensed Bold and Helvetica Neue 97 Black
Condensed Oblique — licensed desktop faces with no web distribution. Archivo's variable font
substitutes for both: one family carrying a width axis (`wdth` 62–125), weights 100–900, and
true italics, so the oblique is real rather than a CSS skew.

**Fidelity.** Verified against the Figma render at 1440×1024: all seven vertical landmarks
(marquee, the four nav items, horizon) land within 0px. Remaining 1–2px differences on glyph
bottom edges are Archivo's descenders, not layout.

**Motion.** The marquee respects `prefers-reduced-motion`.

## Structure

```
src/
├── App.tsx                 routes
├── content.ts              the words on /dev and /about; [brackets] mark sample text
├── index.css               Tailwind + font width utilities + reduced-motion guard
├── components/
│   ├── Landscape.tsx       the horizon image
│   ├── Marquee.tsx         seamless infinite headline
│   ├── NavLinks.tsx        /dev /usr /etc /about
│   └── SectionPage.tsx     shared frame: title on the horizon, content below ground
└── pages/
    ├── About.tsx           bio and contact
    ├── Dev.tsx             projects
    ├── Home.tsx            the Figma frame
    └── Placeholder.tsx     stub for /usr and /etc
```

The Figma file only specifies the landing frame. `/dev` and `/about` extend its picture rather
than follow a design of their own, and `Placeholder.tsx` exists purely so `/usr` and `/etc`
resolve. Replace it as each section gets designed.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to
GitHub Pages.
