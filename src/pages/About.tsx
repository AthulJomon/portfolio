import React from 'react';
import SectionPage from '../components/SectionPage';
import { about } from '../content';

const labelClasses = 'font-bold font-semicondensed text-[clamp(16px,1.25vw,18px)]';

const About: React.FC = () => (
  <SectionPage
    title="/about"
    sky={
      <>
        <p className="max-w-[26ch] font-black italic font-condensed text-[clamp(32px,4.4vw,64px)] leading-[1.05]">
          {about.lead}
        </p>
        <p className="mt-6 max-w-[56ch] font-medium font-semicondensed text-[clamp(17px,1.4vw,20px)] leading-normal">
          {about.body}
        </p>
      </>
    }
  >
    <h2 className="sr-only">skills</h2>
    <div className="flex flex-col gap-[clamp(28px,3vw,44px)]">
      {about.skills.map(({ label, items }) => (
        <section key={label} className="grid items-baseline gap-x-10 gap-y-1 md:grid-cols-[1fr_4fr]">
          <h3 className={labelClasses}>{label}</h3>
          <ul className="flex flex-wrap gap-x-[0.5em] font-black italic font-condensed text-[clamp(26px,3.6vw,52px)] leading-[1.15]">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>

    <h2 className="sr-only">work and education</h2>
    <ul className="mt-[clamp(64px,8vw,120px)] flex flex-col gap-[clamp(40px,4.5vw,64px)]">
      {about.history.map(({ title, place, dates, summary }) => (
        <li key={title} className="grid gap-x-10 gap-y-3 md:grid-cols-[3fr_2fr]">
          <h3 className="font-black italic font-condensed text-[clamp(32px,4.4vw,64px)] leading-[0.95]">{title}</h3>
          <div className="max-w-[46ch] font-medium font-semicondensed text-[clamp(16px,1.25vw,18px)] leading-normal">
            <p className="font-bold">
              {place}, {dates}
            </p>
            <p className="mt-2">{summary}</p>
          </div>
        </li>
      ))}
    </ul>

    <section className="mt-[clamp(40px,4.5vw,64px)] grid gap-x-10 gap-y-3 md:grid-cols-[3fr_2fr]">
      <h2 className="font-black italic font-condensed text-[clamp(32px,4.4vw,64px)] leading-[0.95]">certifications</h2>
      <ul className="flex max-w-[46ch] flex-col gap-2 font-medium font-semicondensed text-[clamp(16px,1.25vw,18px)] leading-normal">
        {about.certifications.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>

    <h2 className="sr-only">contact</h2>
    <dl className="mt-[clamp(64px,8vw,120px)] grid gap-y-[clamp(20px,2.5vw,36px)]">
      {about.contacts.map(({ label, value, href }) => (
        <div key={label} className="grid items-baseline gap-x-10 md:grid-cols-[1fr_4fr]">
          <dt className={labelClasses}>{label}</dt>
          <dd className="font-black italic font-condensed text-[clamp(20px,7vw,32px)] md:text-[clamp(32px,5.21vw,75px)] leading-tight">
            <a
              href={href}
              className="relative after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] underline decoration-2 underline-offset-8 hover:bg-portfolio-yellow hover:text-portfolio-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-portfolio-yellow"
            >
              {value}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  </SectionPage>
);

export default About;
