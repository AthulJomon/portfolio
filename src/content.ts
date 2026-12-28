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
      name: 'therapX',
      year: '2024',
      summary:
        'An experiment in fine-tuning Falcon 7B with QLoRA on a public set of mental health conversations, with a chat window for talking to a tuned model. Not a replacement for a therapist.',
      stack: 'Python, PyTorch, Hugging Face, Gradio',
      links: [
        { label: 'source', href: 'https://github.com/AthulJomon/therapX' },
      ],
    },
    {
      name: 'handwriting to text',
      year: '2023',
      summary:
        'A notebook that reads handwriting from a photo with the Google Cloud Vision API and draws a box around what it found. Tried on English, Hindi and Malayalam.',
      stack: 'Python, Google Cloud Vision, Matplotlib',
      links: [
        { label: 'source', href: 'https://github.com/AthulJomon/AI-Mini-Project' },
      ],
    },
    {
      name: 'geodata processing',
      year: '2023',
      summary:
        'Scripts that convert folders of aerial images to GeoTIFF, one at a time or four at once, and time the difference. Made for an ISRO-IIRS course.',
      stack: 'Python, GDAL',
      links: [
        { label: 'source', href: 'https://github.com/AthulJomon/GeoData-Processing-Using-Python' },
      ],
    },
    {
      name: 'socket chat',
      year: '2023',
      summary:
        'A two-person terminal chat built straight on Python sockets, to learn how they work. A sister project sends files and images the same way.',
      stack: 'Python',
      links: [
        { label: 'chat source', href: 'https://github.com/AthulJomon/Python-Chat-App' },
        { label: 'file transfer source', href: 'https://github.com/AthulJomon/Python-File-Transfer-Using-Sockets' },
      ],
    },
    {
      name: 'tecknowledge-y',
      year: '2023',
      summary:
        'A gadget guide that puts phones, their key specs and the most reviewed brands on one page.',
      stack: 'HTML, CSS',
      links: [
        { label: 'live', href: 'https://athuljomon.github.io/Tech-Recommendation-Web-App/' },
        { label: 'source', href: 'https://github.com/AthulJomon/Tech-Recommendation-Web-App' },
      ],
    },
  ],
};

export interface Render {
  src: string;
  title: string;
  caption: string;
  alt: string;
  href: string;
}

export const etc: { intro: string; renders: Render[] } = {
  intro: 'off the clock, in blender.',
  renders: [
    {
      src: 'etc/donut.jpg',
      title: 'donut',
      caption: 'Modelled, textured and lit in Blender, 2023.',
      alt: 'A 3D donut with glossy blue icing and coloured sprinkles on a magenta background',
      href: 'https://github.com/AthulJomon/Blender-Works',
    },
    {
      src: 'etc/city.jpg',
      title: 'sci-fi city',
      caption: 'Two towers over a dense skyline in green haze, 2023.',
      alt: 'Two tall towers rising from a hazy green city skyline',
      href: 'https://github.com/AthulJomon/Blender-Works-2',
    },
    {
      src: 'etc/motion-tracking.jpg',
      title: 'motion tracking',
      caption: 'Blender’s monkey head tracked into moving footage, 2023. Footage by MART PRODUCTION on Pexels.',
      alt: 'A person walking through a desert towards a large red 3D monkey head beside a sand-covered road',
      href: 'https://github.com/AthulJomon/Motion-Tracking-Using-Blender',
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
