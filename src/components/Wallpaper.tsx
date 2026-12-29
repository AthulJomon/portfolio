import React, { useEffect, useRef } from 'react';
import Ground from './Ground';
import { FIGURE, HILLS } from './landscapeArt';

const LOOP_SECONDS = 12;
/** Drawn "on twos" (12 drawings a second), like hand-drawn animation. */
const DRAWINGS_PER_SECOND = 12;
/** The moment shown to people who ask for reduced motion. */
const STILL_SECONDS = 5;
/** When the smear bursts out behind the figure, and when it goes. */
const SMEAR = { enter: 2, leave: 10 };

// Positions in landscape.png, whose units every shape below shares.
const GROUND = 117;
const FIGURE_X = 1095;
const FIGURE_CENTRE = 1117;
/** The picture is 199 high; Figma's crop hides the last 13 rows. */
const VIEW_BOX = '0 0 1250 185.9';

type Point = [number, number];

const easeOut = (n: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, n)), 4);

/** How far out the smear is, 0–1. Fast in, faster out. */
const smearAmount = (t: number) =>
  easeOut((t - SMEAR.enter) / 0.6) * (1 - easeOut((t - SMEAR.leave) / 0.35));

/** Repeatable noise, 0–1. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Jagged brush stroke from the figure's shoulder to past the right edge. */
const smearPath = (t: number) => {
  const amount = smearAmount(t);
  if (amount < 0.01) return '';
  // The edges are redrawn every third drawing, which makes them flicker like ink.
  const redraw = Math.floor((t * DRAWINGS_PER_SECOND) / 3);
  const upper: Point[] = [];
  const lower: Point[] = [];
  for (let i = 0; i <= 14; i += 1) {
    const p = i / 14;
    const x = FIGURE_CENTRE + p * 160 * amount;
    const jag = (noise(i + redraw * 31) - 0.5) * 42 * p;
    const tatter = noise(i + redraw * 17) * 44 * p;
    upper.push([x, GROUND - 97 - p * 170 + jag]);
    lower.push([x + (i % 2 ? 10 : -10) * p, GROUND - 60 * (1 - p) - tatter]);
  }
  const points = [...upper, ...lower.reverse()];
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
};

/** The figure leans from its feet, like cloth in wind. */
const figureLean = (t: number) => {
  const phase = (t / LOOP_SECONDS) * Math.PI * 2;
  const degrees = Math.sin(phase * 5) * 0.8 + Math.sin(phase * 2) * 0.9;
  return `translate(0 ${GROUND}) skewX(${degrees.toFixed(2)}) translate(0 ${-GROUND})`;
};

const artClasses =
  'pointer-events-none absolute bottom-0 aspect-[1250/185.9] w-full min-w-[875px] select-none overflow-visible';

/**
 * Animated backdrop for a full-height page. Fills its nearest positioned parent
 * and sits behind the content; it is decorative and never takes clicks.
 *
 * Everything is SVG, so the browser redraws it sharp at any size or zoom. The
 * hills hold to the left edge and the figure to the right, so a phone loses the
 * empty middle of the picture instead of either one.
 */
const Wallpaper: React.FC = () => {
  const smearRef = useRef<SVGGElement>(null);
  const figureRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let request = 0;
    let startedAt = 0;
    let lastDrawing = -1;

    const draw = (seconds: number) => {
      const t = seconds % LOOP_SECONDS;
      const path = smearPath(t);
      smearRef.current?.querySelectorAll('path').forEach((node) => node.setAttribute('d', path));
      figureRef.current?.setAttribute('transform', figureLean(t));
      // A dark silhouette reads better than the red figure on top of the pink.
      shadowRef.current?.setAttribute('opacity', smearAmount(t) > 0.5 ? '0.85' : '0');
    };

    const tick = (now: number) => {
      startedAt = startedAt || now;
      const drawing = Math.floor(((now - startedAt) / 1000) * DRAWINGS_PER_SECOND);
      if (drawing !== lastDrawing) {
        lastDrawing = drawing;
        draw(drawing / DRAWINGS_PER_SECOND);
      }
      request = requestAnimationFrame(tick);
    };

    const play = () => {
      cancelAnimationFrame(request);
      if (reducedMotion.matches) draw(STILL_SECONDS);
      else request = requestAnimationFrame(tick);
    };

    play();
    reducedMotion.addEventListener?.('change', play);
    return () => {
      cancelAnimationFrame(request);
      reducedMotion.removeEventListener?.('change', play);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox={VIEW_BOX} className={`${artClasses} left-0`}>
        <defs>
          <linearGradient id="wallpaper-hills" gradientUnits="userSpaceOnUse" x1="0" x2="1900">
            <stop offset="0" stopColor="#15191E" />
            <stop offset="0.38" stopColor="#11201F" />
            <stop offset="0.56" stopColor="#033A2D" />
            <stop offset="0.72" stopColor="#062019" />
            <stop offset="1" stopColor="#000000" />
          </linearGradient>
        </defs>
        <path d={HILLS} transform="translate(0 85) scale(0.25)" fill="url(#wallpaper-hills)" />
      </svg>

      <svg viewBox={VIEW_BOX} className={`${artClasses} right-0`}>
        <defs>
          <clipPath id="wallpaper-figure">
            <path d={FIGURE.outline} />
          </clipPath>
        </defs>
        <g ref={smearRef}>
          <path fill="#19D8D0" transform="translate(-5 -4)" />
          <path fill="#4B1C8C" transform="translate(3 -6)" />
          <path fill="#F2005F" />
        </g>
        <g ref={figureRef}>
          <g transform={`translate(${FIGURE_X} 0) scale(0.125)`}>
            <g clipPath="url(#wallpaper-figure)">
              <path fill={FIGURE.base} d={FIGURE.outline} />
              {FIGURE.patches.map(({ fill, d }) => (
                <path key={fill} fill={fill} d={d} />
              ))}
            </g>
            <path ref={shadowRef} fill="#0C123C" d={FIGURE.outline} opacity="0" />
          </g>
        </g>
        <rect y={GROUND} width="1250" height="70" />
      </svg>
      <Ground />
    </div>
  );
};

export default Wallpaper;
