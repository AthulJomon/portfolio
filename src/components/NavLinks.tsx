import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Order follows the frame's y-coordinates (604 / 677 / 750 / 823), not the Figma
 * layer-tree order, which lists /etc before /usr.
 */
export const NAV_ITEMS = [
  { label: '/dev', to: '/dev' },
  { label: '/usr', to: '/usr' },
  { label: '/etc', to: '/etc' },
  { label: '/about', to: '/about' },
];

/** Shared type treatment: Helvetica Neue 97 Black Condensed Oblique at 60px. */
export const navTypeClasses =
  'font-display font-black italic font-condensed text-portfolio-black text-[clamp(24px,4.17vw,60px)] leading-[1.2167]';

interface NavLinksProps {
  className?: string;
}

const NavLinks: React.FC<NavLinksProps> = ({ className = '' }) => (
  <nav className={`flex flex-col items-start ${className}`}>
    {NAV_ITEMS.map(({ label, to }) => (
      <Link
        key={to}
        to={to}
        // Hover and focus states aren't specified in the design — kept minimal so
        // the links stay operable and keyboard-visible without inventing styling.
        className={`${navTypeClasses} transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portfolio-black`}
      >
        {label}
      </Link>
    ))}
  </nav>
);

export default NavLinks;
