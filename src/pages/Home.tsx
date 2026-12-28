import React from 'react';
import Landscape from '../components/Landscape';
import Marquee from '../components/Marquee';
import NavLinks from '../components/NavLinks';

/**
 * Figma: Main Screen option 3 → Desktop - 1 (node 15:39), a 1440×1024 frame.
 * Offsets are expressed as ratios of that frame so the layout scales fluidly.
 */
const Home: React.FC = () => (
  <div className="relative min-h-screen w-full overflow-hidden bg-portfolio-yellow">
    {/* Headline ink starts at y=151 of 1024 → 13.96%. Offset is measured from the
        rendered frame rather than the node's y=133, since the gap between a text
        node's box and its cap height differs between Helvetica Neue and Archivo. */}
    <Marquee className="absolute inset-x-0 top-[13.96%]" />

    {/* The stack is anchored to the bottom of the frame rather than the top, so
        it stays clear of the horizon at any viewport height. Left x=47 of 1440.
        12.93% puts /about's baseline on the Figma render's, with the 73px pitch
        between items falling out of the line-height. */}
    <NavLinks className="absolute bottom-[clamp(82px,12.93%,133px)] left-[clamp(20px,3.26vw,47px)]" />

    {/* Rendered after the nav, as in Figma: the PNG's box starts at y=825 and so
        overlaps /about, but its upper region is transparent. pointer-events-none
        keeps the links clickable underneath. */}
    <Landscape />
  </div>
);

export default Home;
