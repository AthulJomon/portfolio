import React from 'react';
import { Link } from 'react-router-dom';
import { navTypeClasses } from '../components/NavLinks';

interface PlaceholderProps {
  title: string;
}

/**
 * Not part of the Figma file. The design only specifies the landing frame, so
 * this exists purely so the four nav links resolve instead of dead-ending.
 * Replace it as each section gets designed.
 */
const Placeholder: React.FC<PlaceholderProps> = ({ title }) => (
  <div className="flex min-h-viewport w-full flex-col items-start justify-center gap-4 bg-portfolio-yellow px-[clamp(20px,3.26vw,47px)]">
    <h1 className={navTypeClasses}>{title}</h1>
    <Link
      to="/"
      className="-my-2.5 py-2.5 font-display font-bold italic font-condensed text-portfolio-black text-[clamp(18px,1.6vw,24px)] underline underline-offset-4 hover:opacity-70"
    >
      back
    </Link>
  </div>
);

export default Placeholder;
