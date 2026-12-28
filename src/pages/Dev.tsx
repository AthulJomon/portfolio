import React from 'react';
import SectionPage from '../components/SectionPage';
import { dev } from '../content';

const Dev: React.FC = () => (
  <SectionPage
    title="/dev"
    skyHeight="short"
    sky={
      <p className="font-black italic font-expanded text-[clamp(22px,2.8vw,40px)] leading-[1.15]">{dev.intro}</p>
    }
  >
    <ul className="flex flex-col gap-[clamp(48px,6vw,88px)]">
      {dev.projects.map(({ name, year, summary, stack, links }) => (
        <li key={name} className="grid gap-x-10 gap-y-4 md:grid-cols-[3fr_2fr]">
          <h2 className="font-black italic font-expanded text-[clamp(26px,8.2vw,32px)] leading-none md:text-[clamp(32px,4.4vw,64px)]">{name}</h2>
          <div className="max-w-[46ch] font-expanded text-[clamp(15px,1.12vw,16px)] font-medium leading-normal">
            <p>{summary}</p>
            <p className="mt-3 font-bold">
              {stack}, {year}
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
