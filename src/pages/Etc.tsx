import React from 'react';
import SectionPage from '../components/SectionPage';
import { etc } from '../content';

const Etc: React.FC = () => (
  <SectionPage
    title="/etc"
    skyHeight="short"
    sky={
      <p className="font-black italic font-condensed text-[clamp(28px,3.6vw,52px)] leading-[1.1]">{etc.intro}</p>
    }
  >
    <ul className="grid gap-x-[clamp(20px,3.26vw,47px)] gap-y-[clamp(48px,6vw,88px)] md:grid-cols-2">
      {etc.renders.map(({ src, title, caption, alt, href }, i) => (
        // The first render leads at full width; the rest sit in pairs.
        <li key={src} className={i === 0 ? 'md:col-span-2' : undefined}>
          <img
            src={`${process.env.PUBLIC_URL}/${src}`}
            alt={alt}
            width={1920}
            height={1080}
            loading="lazy"
            className="h-auto w-full"
          />
          <h2 className="mt-5 font-black italic font-condensed text-[clamp(32px,4.4vw,64px)] leading-none">
            <a
              href={href}
              className="relative after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] underline decoration-2 underline-offset-8 hover:bg-portfolio-yellow hover:text-portfolio-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portfolio-yellow"
            >
              {title}
            </a>
          </h2>
          <p className="mt-4 max-w-[46ch] font-semicondensed text-[clamp(16px,1.25vw,18px)] font-medium leading-normal">
            {caption}
          </p>
        </li>
      ))}
    </ul>
  </SectionPage>
);

export default Etc;
