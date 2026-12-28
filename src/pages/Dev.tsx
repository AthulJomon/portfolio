import React from 'react';
import SectionPage from '../components/SectionPage';
import { dev } from '../content';

const Dev: React.FC = () => (
  <SectionPage
    title="/dev"
    skyHeight="short"
    sky={
      <p className="font-black italic font-condensed text-[clamp(28px,3.6vw,52px)] leading-[1.1]">{dev.intro}</p>
    }
  >
    <ul className="flex flex-col gap-[clamp(48px,6vw,88px)]">
      {dev.projects.map(({ name, year, summary, stack, links }) => (
        <li key={name} className="grid gap-x-10 gap-y-4 md:grid-cols-[3fr_2fr]">
          <h2 className="font-black italic font-condensed text-[clamp(44px,8vw,115px)] leading-[0.9]">{name}</h2>
          <div className="max-w-[46ch] font-semicondensed text-[clamp(16px,1.25vw,18px)] font-medium leading-normal">
            <p>{summary}</p>
            <p className="mt-3 font-bold">
              {year ? `${stack}, ${year}` : stack}
            </p>
            {links.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-4 font-bold">
                {links.map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    aria-label={`${name} ${label}`}
                    className="whitespace-nowrap relative after:absolute after:inset-x-0 after:-inset-y-2 after:content-[''] py-1 underline underline-offset-4 hover:bg-portfolio-yellow hover:text-portfolio-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portfolio-yellow"
                  >
                    {label}
                  </a>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </SectionPage>
);

export default Dev;
