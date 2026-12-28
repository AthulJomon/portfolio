/**
 * GitHub Pages has no SPA rewrite, so it only answers 200 for paths that exist as
 * files. Copy the built shell to one page per route, and let React Router render it.
 *
 * Each route gets two copies because Pages resolves them differently:
 *   about.html        -> /about   (without it, /about is a 301 to /about/)
 *   about/index.html  -> /about/  (without it, /about/ is a 404)
 *
 * 404.html is the same shell; Pages serves it with a 404 status for anything else.
 */
const fs = require('fs');
const path = require('path');
const navItems = require('../src/navItems.json');

// /usr has left the menu, but App.tsx still sends its old links to /about.
const routes = [...navItems.map(({ to }) => to), '/usr'];

const buildDir = path.join(__dirname, '..', 'build');
const shell = path.join(buildDir, 'index.html');

for (const to of routes) {
  const route = path.join(buildDir, to);
  fs.mkdirSync(route, { recursive: true });
  fs.copyFileSync(shell, `${route}.html`);
  fs.copyFileSync(shell, path.join(route, 'index.html'));
}

fs.copyFileSync(shell, path.join(buildDir, '404.html'));

console.log(`Emitted pages for ${routes.join(', ')} and 404.html`);
