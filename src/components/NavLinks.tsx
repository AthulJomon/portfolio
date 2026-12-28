import React from 'react';
import { Link } from 'react-router-dom';
import navItems from '../navItems.json';

/**
 * Order follows the frame's y-coordinates (604 / 677 / 750 / 823), not the Figma
 * layer-tree order, which lists /etc before /usr.
 *
 * The list is JSON so scripts/emit-route-pages.js can emit a page for each route.
 */
export const NAV_ITEMS = navItems;

/**
 * Shared type treatment: Tektur Black at its narrowest, slanted, 60px on the frame.
 * Phones get their own scale, since 4.17vw of a phone is too small to read. It
 * follows height too, so four links fit on a phone held sideways.
 */
export const navTypeClasses =
  'font-display font-black italic font-condensed text-portfolio-black text-[clamp(34px,min(11vw,11vh),44px)] sm:text-[clamp(34px,4.17vw,60px)] leading-[1.2167]';

interface NavLinksProps {
  className?: string;
}

const NavLinks: React.FC<NavLinksProps> = ({ className = '' }) => (
  <nav className={`flex flex-col items-start ${className}`}>
    {NAV_ITEMS.map(({ label, to }) => (
      <Link
        key={to}
        to={to}
        // 44px is the smallest comfortable touch target; desktop rows are taller.
        // Hover and focus states aren't specified in the design — kept minimal so
        // the links stay operable and keyboard-visible without inventing styling.
        className={`${navTypeClasses} flex min-h-[44px] items-center hover:bg-portfolio-black hover:text-portfolio-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portfolio-black`}
      >
        {label}
      </Link>
    ))}
  </nav>
);

export default NavLinks;
