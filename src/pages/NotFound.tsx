import React from 'react';
import { Link } from 'react-router-dom';
import { navTypeClasses } from '../components/NavLinks';

/**
 * Catch-all for addresses that match no route. Not part of the Figma file, so it
 * borrows Placeholder's layout and type rather than inventing its own.
 */
const NotFound: React.FC = () => (
  <main className="flex min-h-viewport w-full flex-col items-start justify-center gap-4 bg-portfolio-yellow px-[clamp(20px,3.26vw,47px)]">
    <h1 className={navTypeClasses}>/404</h1>
    <p className="font-display font-bold italic font-condensed text-portfolio-black text-[clamp(18px,1.6vw,24px)]">
      there is no page at this address
    </p>
    <Link
      to="/"
      className="-my-2.5 py-2.5 font-display font-bold italic font-condensed text-portfolio-black text-[clamp(18px,1.6vw,24px)] underline underline-offset-4 hover:opacity-70"
    >
      back to home
    </Link>
  </main>
);

export default NotFound;
