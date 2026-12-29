import React from 'react';
import Marquee from '../components/Marquee';
import NavLinks from '../components/NavLinks';
import Wallpaper from '../components/Wallpaper';

/**
 * Figma: Main Screen option 3 → Desktop - 1 (node 15:39), a 1440×1024 frame.
 * Offsets are expressed as ratios of that frame so the layout scales fluidly.
 */
const Home: React.FC = () => (
  // The scene fills the visible screen. Behind it the ground runs on for the height
  // of a phone's toolbar, so there is still ground there when the toolbar shrinks.
  <div className="min-h-[100lvh] bg-portfolio-black">
    <div className="relative min-h-viewport w-full overflow-hidden bg-portfolio-yellow">
      <Wallpaper />

      {/* Headline ink starts at y=151 of 1024 → 13.96%. Offset is measured from the
          rendered frame rather than the node's y=133, since the gap between a text
          node's box and its cap height differs between Helvetica Neue and Tektur.
          A phone held sideways has no height to spare, so it moves up there. */}
      <Marquee className="absolute inset-x-0 top-[13.96%] [@media(max-height:400px)]:top-3" />

      {/* The stack is anchored to the bottom of the frame rather than the top, so
          it stays clear of the horizon at any viewport height. Left x=47 of 1440.
          12.93% puts /about's baseline on the Figma render's, with the 73px pitch
          between items falling out of the line-height. Below lg the ground is a
          shallower band, so the stack can sit lower and clear the headline on a
          phone held sideways. */}
      <NavLinks className="absolute bottom-[clamp(60px,12.93%,133px)] lg:bottom-[clamp(82px,12.93%,133px)] left-page" />
    </div>
  </div>
);

export default Home;
