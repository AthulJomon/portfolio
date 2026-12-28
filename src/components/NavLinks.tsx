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
 * Shared type treatment: the widest, heaviest Archivo italic, 60px on the frame.
 * Phones get their own scale, since 4.17vw of a phone is too small to read.
 */
export const navTypeClasses =
  'font-display font-black italic font-expanded text-portfolio-black text-[clamp(32px,9vw,38px)] sm:text-[clamp(32px,4.17vw,60px)] leading-[1.2167]';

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
