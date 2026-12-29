// The site's entrance: 0.6s, fast then settling, held at 12 drawings a second
// like the wallpaper. Each keyframe is one drawing; step-end holds it.
const DRAWINGS = 7;
const snapIn = Object.fromEntries(
  Array.from({ length: DRAWINGS + 1 }, (_, i) => {
    const left = Math.pow(1 - i / DRAWINGS, 4) * -100;
    return [`${((i / DRAWINGS) * 100).toFixed(2)}%`, { transform: `translateX(${left.toFixed(2)}vw)` }];
  })
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        // Side margin, 47px on the 1440px frame. Wider beside an iPhone's notch.
        page: 'max(clamp(20px, 3.26vw, 47px), env(safe-area-inset-left), env(safe-area-inset-right))',
      },
      colors: {
        'portfolio-yellow': '#F2E900',
        'portfolio-black': '#000000',
      },
      fontFamily: {
        display: ['Tektur', 'Arial', 'sans-serif'],
      },
      keyframes: {
        'snap-in': snapIn,
        marquee: {
          from: { transform: 'translateX(0)' },
          // The track renders its content twice, so -50% lands exactly on the
          // start of the second copy and the seam is invisible.
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'snap-in': 'snap-in 0.6s step-end both',
        marquee: 'marquee 24s linear infinite',
      },
    },
  },
  plugins: [],
}
