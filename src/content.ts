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
  year?: string;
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
      name: 'ride matching',
      summary:
        'A distributed simulator that matches riders with drivers, load-tested with Locust at more than 500 requests a second.',
      stack: 'Python, Redis, Flask, Docker, Locust',
      links: [],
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

export interface Skills {
  label: string;
  items: string[];
}

export const usr: { intro: string; skills: Skills[]; certifications: string[] } = {
  intro: 'what i work with.',
  skills: [
    { label: 'languages', items: ['Python', 'C++', 'SQL', 'JavaScript', 'C', 'HTML', 'CSS'] },
    { label: 'frameworks and tools', items: ['Flask', 'Redis', 'PostgreSQL', 'Docker', 'Git', 'Hugging Face'] },
    { label: 'testing and delivery', items: ['REST APIs', 'Unit testing', 'Locust', 'GitHub Actions'] },
    { label: 'aws', items: ['EC2', 'S3', 'Lambda', 'IAM', 'VPC', 'CloudFormation'] },
  ],
  certifications: [
    'AWS Machine Learning Foundations',
    'AWS Academy Cloud Architecting',
    'AI-ML Virtual Internship, AICTE NEAT',
    'TensorFlow Custom Models, DeepLearning.AI',
    '5-star HackerRank badges in Python, C++, SQL and Problem Solving',
  ],
};

export interface Post {
  title: string;
  place: string;
  dates: string;
  summary: string;
}

export const about: {
  lead: string;
  body: string;
  history: Post[];
  contacts: { label: string; value: string; href: string }[];
} = {
  lead: 'i’m athul jomon. i build backend and full-stack software in bangalore.',
  body: 'I’m an associate software engineer at Accenture, where I automate client work, manage an engineering lab and pitch products to visiting clients. Before that I studied computer science at SRM in Chennai and helped found its game developers club.',
  history: [
    {
      title: 'associate software engineer',
      place: 'Accenture',
      dates: 'Sep 2024 to now',
      summary:
        'Cut manual effort by 25% by automating client processes with PowerApps, and reporting time by 40% with Microsoft Copilot.',
    },
    {
      title: 'industryX intern',
      place: 'Accenture',
      dates: 'Feb to Jun 2024',
      summary:
        'Built synthetic data pipelines with SDV that grew training data by 1.4 to 2 times, and checked the results against real data.',
    },
    {
      title: 'b.tech, computer science',
      place: 'SRM Institute of Science and Technology, Chennai',
      dates: '2020 to 2024',
      summary: 'Graduated with a CGPA of 9.18 out of 10. Member of the ACM student chapter.',
    },
  ],
  contacts: [
    { label: 'github', value: 'AthulJomon', href: 'https://github.com/AthulJomon' },
    { label: 'email', value: 'athuljomon10@gmail.com', href: 'mailto:athuljomon10@gmail.com' },
    { label: 'linkedin', value: 'athul-jomon', href: 'https://www.linkedin.com/in/athul-jomon-949201239' },
  ],
};
