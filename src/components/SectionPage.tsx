import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from './NavLinks';
import Wallpaper from './Wallpaper';

const SITE_TITLE = 'athul jomon';

// The after: box widens the touch target to 44px without growing the hover strip.
const headerLinkClasses =
  "whitespace-nowrap relative after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] py-2 underline-offset-4 hover:bg-portfolio-black hover:text-portfolio-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-portfolio-black";

interface SectionPageProps {
  title: string;
  /** Shown in the yellow sky, above the title. */
  sky: React.ReactNode;
  /** `full` fills the first screen with sky; `short` brings the ground up sooner. */
  skyHeight?: 'full' | 'short';
  /** Shown on the black ground, below the horizon. */
  children: React.ReactNode;
}

/**
 * Shared frame for the sections, which the Figma file doesn't cover. It carries
 * the landing page's picture on: the section name stands on the horizon beside
 * the figure, and scrolling goes down into the black ground.
 */
const SectionPage: React.FC<SectionPageProps> = ({ title, sky, skyHeight = 'full', children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${title} // ${SITE_TITLE}`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);

  return (
    <main className="flex min-h-viewport w-full flex-col overflow-x-hidden bg-portfolio-black font-display">
      <div
        className={`relative flex flex-col bg-portfolio-yellow text-portfolio-black ${
          skyHeight === 'full' ? 'min-h-viewport' : 'min-h-[min(78vh,90vw)]'
        }`}
      >
        <header className="flex items-baseline justify-between gap-3 px-page pt-[clamp(12px,2vw,28px)] font-condensed text-[clamp(18px,1.95vw,28px)] leading-tight">
          <Link to="/" className={`font-black italic ${headerLinkClasses}`}>
            {SITE_TITLE}
          </Link>
          <nav aria-label="Sections" className="flex gap-[clamp(12px,2vw,32px)] font-black italic">
            {NAV_ITEMS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `${headerLinkClasses} ${isActive ? 'underline decoration-2' : ''}`}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>

        <div className="flex grow flex-col">
          <div className="animate-snap-in px-page pb-10 pt-[clamp(32px,5vw,72px)]">{sky}</div>

          {/* The wallpaper's ground line is 68.9/1250 of its width above the bottom, and it
              is never under 875px wide. Tektur's baseline sits about 0.16em above the bottom of a
              leading-none box. The margin puts one on the other, so the letters stand on
              the horizon. A long name is set smaller on phones, to end before the figure. */}
          <h1
            className={`mb-[calc(max(5.51vw,48.2px)-0.16em)] mt-auto animate-snap-in whitespace-nowrap pl-page font-black italic leading-none font-condensed md:text-[24vw] ${
              title.length > 5 ? 'text-[19vw]' : 'text-[28vw]'
            }`}
          >
            {title}
          </h1>
        </div>

        {/* After the title, as on the landing page, so the hills pass in front of it. */}
        <Wallpaper />
      </div>

      {/* relative, so it scrolls over the strip of ground fixed at the bottom edge. */}
      <div className="relative px-page pb-[clamp(56px,8vw,120px)] pt-[clamp(32px,5vw,72px)] text-portfolio-yellow">
        {children}
      </div>
    </main>
  );
};

export default SectionPage;
