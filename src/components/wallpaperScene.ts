/**
 * Draws the animated wallpaper. Everything is a pure function of time, so any
 * moment of the loop can be drawn on its own (used for the reduced-motion still).
 *
 * Style reference: the Cyberpunk: Edgerunners opening credits. Flat yellow, cut
 * by diagonal shards that open onto a halftone city, with slanted name strips
 * that swap colours where a shard crosses them. All artwork here is original.
 */

export const LOOP_SECONDS = 12;
/** Drawn "on twos" (12 drawings a second), like hand-drawn animation. */
export const DRAWINGS_PER_SECOND = 12;
/** The moment shown to people who ask for reduced motion. */
export const STILL_SECONDS = 3.5;

const YELLOW = '#F2E900';
const BLACK = '#000000';
const PINK = '#F2005F';
const CYAN = '#19D8D0';
const PURPLE = '#4B1C8C';

const STRIP_TEXT = 'ATHUL JOMON';
const STRIP_FONT = "italic 900 100px Archivo, 'Helvetica Neue', Arial, sans-serif";

// Measurements of landscape.png (1250×199).
const ART = {
  width: 1250,
  height: 199,
  ground: 118,
  // Rows Figma's centre crop hides below the frame.
  hiddenBelow: 13.1,
  figure: { x: 1095, width: 45 },
};
/**
 * Room the nav takes at the bottom of a phone screen: four 44px links, their
 * offset from the bottom edge (see Home) and a small gap.
 */
const navRoom = (height: number) => 4 * 44 + Math.max(60, height * 0.1293) + 14;
/** Keeps the figure readable on phones, where 1250px of art would shrink to 390. */
const MIN_ART_SCALE = 0.7;

type Point = [number, number];
type Ctx = CanvasRenderingContext2D;

interface Shard {
  /** Seconds into the loop. */
  open: number;
  close: number;
  city: 'teal' | 'magenta';
  /** Left and right edges, top to bottom, as fractions of the area above ground. */
  left: Point[];
  right: Point[];
}

// The nav sits bottom left, so every shard stays right of it lower down.
const SHARDS: Shard[] = [
  {
    open: 0.8,
    close: 6,
    city: 'teal',
    left: [[0.2, 0], [0.45, 0.52], [0.4, 0.52], [0.62, 1]],
    right: [[0.55, 0], [0.77, 0.45], [0.7, 0.45], [0.92, 1]],
  },
  {
    open: 5,
    close: 9.6,
    city: 'magenta',
    left: [[0.78, 0], [0.62, 0.42], [0.68, 0.42], [0.46, 1]],
    right: [[1.12, 0], [0.93, 0.48], [0.99, 0.48], [0.76, 1]],
  },
  {
    open: 8.8,
    close: 11.6,
    city: 'teal',
    left: [[0.36, 0], [0.53, 0.4], [0.5, 0.4], [0.74, 1]],
    right: [[0.46, 0], [0.65, 0.36], [0.62, 0.36], [0.84, 1]],
  },
];

// tallY is used on portrait screens, where the strips cross above the nav.
const STRIPS = [
  { enter: 1.4, leave: 5.4, y: 0.55, tallY: 0.42, size: 1 },
  { enter: 1.8, leave: 5.2, y: 0.8, tallY: 0.62, size: 1.25 },
];

const SMEAR = { enter: 6, leave: 10.4 };

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - Math.pow(1 - clamp01(n), 4);

/** 0 → 1 as something arrives, 1 → 0 as it goes. Fast in, faster out. */
const presence = (t: number, from: number, to: number) =>
  easeOut((t - from) / 0.6) * (1 - easeOut((to < t ? t - to : 0) / 0.35));

/** Repeatable noise, 0–1. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const trace = (ctx: Ctx, points: Point[], dx = 0, dy = 0) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x + dx, y + dy) : ctx.moveTo(x + dx, y + dy)));
  ctx.closePath();
};

const makeCanvas = (width: number, height: number) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  return canvas;
};

/** A night skyline under a halftone screen. Drawn once per resize. */
const paintCity = (width: number, height: number, magenta: boolean) => {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  const [top, bottom, far, near, lit] = magenta
    ? ['#C414C9', '#7A0E8E', '#8A129C', '#3B0A5C', '#FF5BE0']
    : ['#0E7C78', '#0A3F46', '#0C5A5C', '#062A33', '#3FE0D0'];

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, top);
  sky.addColorStop(1, bottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const unit = Math.max(28, height / 16);
  [far, near].forEach((color, layer) => {
    let x = -unit;
    for (let i = 0; x < width; i += 1) {
      const seed = i + layer * 500 + (magenta ? 1000 : 0);
      const w = unit * (1 + noise(seed) * 1.8);
      const h = height * (layer ? 0.18 + noise(seed + 0.3) * 0.4 : 0.45 + noise(seed + 0.3) * 0.42);
      ctx.fillStyle = color;
      ctx.fillRect(x, height - h, w, h);
      ctx.fillStyle = lit;
      const cell = unit / 3;
      for (let wy = height - h + cell; wy < height - cell; wy += cell) {
        for (let wx = x + cell * 0.6; wx < x + w - cell * 0.7; wx += cell) {
          const n = noise(wx * 0.37 + wy * 1.31 + seed);
          if (n > 0.8) {
            ctx.globalAlpha = 0.25 + (n - 0.8) * 3;
            ctx.fillRect(wx, wy, cell * 0.55, cell * 0.28);
          }
        }
      }
      ctx.globalAlpha = 1;
      x += w * (layer ? 1.15 : 0.95);
    }
  });

  const dot = magenta ? 6 : 5;
  ctx.fillStyle = magenta ? '#FF4BEA' : '#22B5A8';
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  for (let row = 0, y = 0; y < height; row += 1, y += dot) {
    const r = dot * 0.36 * (1 - (y / height) * 0.75);
    for (let x = row % 2 ? dot / 2 : 0; x < width; x += dot) {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
  }
  ctx.fill();
  ctx.globalAlpha = 1;
  return canvas;
};

export interface Scene {
  draw: (seconds: number) => void;
}

export const createScene = (
  ctx: Ctx,
  art: HTMLImageElement,
  width: number,
  height: number,
  pixelRatio: number
): Scene => {
  const scale = Math.max(width / ART.width, MIN_ART_SCALE);
  const artTop = height - scale * (ART.height - ART.hiddenBelow);
  const ground = artTop + scale * ART.ground;
  const cities = {
    teal: paintCity(width * 1.25, ground, false),
    magenta: paintCity(width * 1.25, ground, true),
  };

  ctx.font = STRIP_FONT;
  const textWidth = ctx.measureText(STRIP_TEXT).width;
  // Big enough to fill the open area, small enough to show the whole name. A tall
  // screen has the full width free above the nav; a wide one only the right side.
  const tall = height > width;
  const stripLeft = width * (tall ? 0.08 : 0.4);
  const stripRoom = width * (tall ? 0.86 : 0.56);
  // On short phone screens the strips move up together, so none covers the nav.
  const lowestStrip = Math.max(...STRIPS.map(({ tallY }) => tallY)) * ground;
  const stripLift = tall ? Math.max(0, lowestStrip - (height - navRoom(height))) : 0;
  const largestStrip = Math.max(...STRIPS.map(({ size }) => size));
  const stripSize = Math.min((stripRoom / largestStrip / textWidth) * 100, height * 0.16);

  // The figure turns to a dark silhouette while the pink smear is behind it.
  const shadow = makeCanvas(ART.figure.width, ART.ground);
  const shadowCtx = shadow.getContext('2d');
  if (shadowCtx) {
    shadowCtx.drawImage(art, -ART.figure.x, 0);
    shadowCtx.globalCompositeOperation = 'source-atop';
    shadowCtx.fillStyle = 'rgba(12, 18, 60, 0.85)';
    shadowCtx.fillRect(0, 0, shadow.width, shadow.height);
  }

  const shardOutline = (shard: Shard, t: number): Point[] | null => {
    const amount = presence(t, shard.open, shard.close);
    if (amount < 0.01) return null;
    const drift = (t - shard.open) * 0.006;
    const edge = (side: Point[], other: Point[]) =>
      side.map(([x, y], i): Point => {
        const middle = (x + other[i][0]) / 2;
        return [(middle + (x - middle) * amount + drift) * width, y * ground];
      });
    return [...edge(shard.left, shard.right), ...edge(shard.right, shard.left).reverse()];
  };

  const drawStrips = (t: number, strip: string, letters: string) => {
    STRIPS.forEach(({ enter, leave, y, tallY, size }) => {
      if (t < enter || t > leave + 0.35) return;
      const px = stripSize * size;
      const k = px / 100;
      const slide = (1 - easeOut((t - enter) / 0.6)) * width + easeOut((t - leave) / 0.35) * width;
      ctx.save();
      ctx.translate(stripLeft + slide - (t - enter) * width * 0.008, ground * (tall ? tallY : y) - stripLift);
      ctx.rotate(-0.2);
      ctx.scale(k, k);
      ctx.fillStyle = strip;
      ctx.fillRect(-14, -80, textWidth + 34, 88);
      ctx.font = STRIP_FONT;
      ctx.fillStyle = letters;
      ctx.fillText(STRIP_TEXT, 0, 0);
      ctx.restore();
    });
  };

  const drawSmear = (t: number, frame: number) => {
    const amount = presence(t, SMEAR.enter, SMEAR.leave);
    if (amount < 0.01) return;
    const boil = Math.floor(frame / 3);
    const footX = width - (ART.width - ART.figure.x - ART.figure.width / 2) * scale;
    const reach = (width - footX + 30) * amount;
    const figureHeight = ART.ground * scale;
    const upper: Point[] = [];
    const lower: Point[] = [];
    for (let i = 0; i <= 12; i += 1) {
      const p = i / 12;
      const x = footX + p * reach;
      const jag = (noise(i + boil * 31) - 0.5) * figureHeight * 0.3 * p;
      upper.push([x, ground - figureHeight * (0.82 + p * 1.1) + jag]);
      const tatter = noise(i + boil * 17) * 0.35 * p;
      lower.push([x + (i % 2 ? 9 : -9) * scale * p, ground - figureHeight * (0.5 * (1 - p) + tatter)]);
    }
    const shape = [...upper, ...lower.reverse()];
    ctx.fillStyle = CYAN;
    trace(ctx, shape, -5 * scale, -4 * scale);
    ctx.fill();
    ctx.fillStyle = PURPLE;
    trace(ctx, shape, 3 * scale, -6 * scale);
    ctx.fill();
    ctx.fillStyle = PINK;
    trace(ctx, shape);
    ctx.fill();
  };

  const drawLandscape = (t: number, frame: number) => {
    const { figure } = ART;
    const figureLeft = width - (ART.width - figure.x) * scale;
    const artHeight = ART.height * scale;

    ctx.fillStyle = BLACK;
    ctx.fillRect(0, ground, width, height - ground);
    // Hills hold to the left edge and the figure to the right, so a narrow
    // screen loses the empty middle of the picture instead of either one.
    const leftSource = figureLeft / scale;
    ctx.drawImage(art, 0, 0, leftSource, ART.height, 0, artTop, figureLeft, artHeight);
    const restSource = figure.x + figure.width;
    ctx.drawImage(
      art, restSource, 0, ART.width - restSource, ART.height,
      figureLeft + figure.width * scale, artTop, (ART.width - restSource) * scale, artHeight
    );

    // The figure sways from the feet up, a slice at a time, like cloth in wind.
    const inShadow = presence(t, SMEAR.enter, SMEAR.leave) > 0.5;
    const slice = 2;
    for (let y = 0; y < ART.ground; y += slice) {
      const lift = 1 - y / ART.ground;
      const phase = (frame / (LOOP_SECONDS * DRAWINGS_PER_SECOND)) * Math.PI * 2;
      const sway = (Math.sin(phase * 5 + y * 0.09) * 1.3 + Math.sin(phase * 2) * 1.2) * lift;
      ctx.drawImage(
        inShadow ? shadow : art, inShadow ? 0 : figure.x, y, figure.width, slice,
        figureLeft + sway * scale, artTop + y * scale, figure.width * scale, slice * scale + 0.5
      );
    }
  };

  return {
    draw: (seconds) => {
      const t = seconds % LOOP_SECONDS;
      const frame = Math.floor(t * DRAWINGS_PER_SECOND);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.fillStyle = YELLOW;
      ctx.fillRect(0, 0, width, height);
      drawStrips(t, BLACK, YELLOW);

      SHARDS.forEach((shard) => {
        const outline = shardOutline(shard, t);
        if (!outline) return;
        const fringe = Math.max(3, width * 0.004);
        ctx.fillStyle = shard.city === 'teal' ? PINK : CYAN;
        trace(ctx, outline, fringe, 0);
        ctx.fill();
        ctx.save();
        trace(ctx, outline);
        ctx.clip();
        const city = cities[shard.city];
        ctx.drawImage(city, -((t - shard.open) / LOOP_SECONDS) * width * 0.25, 0);
        drawStrips(t, '#FFFFFF', '#0A4A4E');
        ctx.restore();
      });

      drawSmear(t, frame);
      drawLandscape(t, frame);
    },
  };
};
