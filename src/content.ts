/**
 * Everything the section pages say, kept apart from how they look.
 *
 * Text in [square brackets] is sample text waiting for the real thing. It shows
 * on the page with its brackets on, so nothing made up can pass for fact.
 * `grep -n "\[" src/content.ts` lists what is still missing.
 */

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  year: string;
  summary: string;
  stack: string;
  links: ProjectLink[];
}

export const dev: { intro: string; projects: Project[] } = {
  intro: 'things i have built.',
  projects: [
    {
      name: 'portfolio',
      year: '2026',
      summary:
        'The site you are on. Designed in Figma, with type and layout that scale with the window.',
      stack: 'React, TypeScript, Tailwind CSS',
      links: [{ label: 'source', href: 'https://github.com/AthulJomon/portfolio' }],
    },
    {
      name: '[project two]',
      year: '[year]',
      summary: '[What it does, who it is for, and the part you built. Two sentences is plenty.]',
      stack: '[languages and tools]',
      links: [],
    },
    {
      name: '[project three]',
      year: '[year]',
      summary: '[What it does, who it is for, and the part you built. Two sentences is plenty.]',
      stack: '[languages and tools]',
      links: [],
    },
  ],
};

export const about: { lead: string; body: string; contacts: { label: string; value: string; href?: string }[] } = {
  lead: 'i’m athul jomon. [one line on what you do and where you are based.]',
  body: '[A short paragraph in your own voice: how you got here, what you like working on, and what you are looking for next.]',
  contacts: [
    { label: 'github', value: 'AthulJomon', href: 'https://github.com/AthulJomon' },
    { label: 'email', value: '[public email address]' },
    { label: 'linkedin', value: '[profile link]' },
  ],
};
