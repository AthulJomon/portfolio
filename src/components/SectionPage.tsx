import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Landscape from './Landscape';
import { NAV_ITEMS } from './NavLinks';

const SITE_TITLE = 'athul jomon';

const headerLinkClasses =
  'py-2 underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-portfolio-black';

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
    <main className="flex min-h-screen w-full flex-col overflow-x-hidden bg-portfolio-black font-display">
      <div
        className={`relative flex flex-col bg-portfolio-yellow text-portfolio-black ${
          skyHeight === 'full' ? 'min-h-screen' : 'min-h-[min(78vh,90vw)]'
        }`}
      >
        <header className="flex items-baseline justify-between gap-4 px-[clamp(20px,3.26vw,47px)] pt-[clamp(12px,2vw,28px)] font-condensed text-[clamp(18px,1.95vw,28px)] leading-tight">
          <Link to="/" className={`font-bold ${headerLinkClasses}`}>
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
          <div className="px-[clamp(20px,3.26vw,47px)] pb-10 pt-[clamp(32px,5vw,72px)]">{sky}</div>

          {/* The ground line is 5.42vw above the bottom of the landscape image, and
              Archivo's baseline is 0.17em above the bottom of a leading-none box. The
              margin puts one on the other, so the letters stand on the horizon. */}
          <h1 className="mb-[calc(5.42vw-0.17em)] mt-auto whitespace-nowrap pl-[clamp(20px,3.26vw,47px)] text-[28vw] font-black italic leading-none font-condensed md:text-[24vw]">
            {title}
          </h1>
        </div>

        {/* After the title, as on the landing page, so the hills pass in front of it. */}
        <Landscape />
      </div>

      <div className="px-[clamp(20px,3.26vw,47px)] pb-[clamp(56px,8vw,120px)] pt-[clamp(32px,5vw,72px)] text-portfolio-yellow">
        {children}
      </div>
    </main>
  );
};

export default SectionPage;
