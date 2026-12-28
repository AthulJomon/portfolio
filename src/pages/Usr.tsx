import React from 'react';
import SectionPage from '../components/SectionPage';
import { usr } from '../content';

const labelClasses = 'font-bold font-semicondensed text-[clamp(16px,1.25vw,18px)]';

const Usr: React.FC = () => (
  <SectionPage
    title="/usr"
    skyHeight="short"
    sky={
      <p className="font-black italic font-condensed text-[clamp(28px,3.6vw,52px)] leading-[1.1]">{usr.intro}</p>
    }
  >
    <div className="flex flex-col gap-[clamp(40px,4.5vw,64px)]">
      {usr.skills.map(({ label, items }) => (
        <section key={label} className="grid items-baseline gap-x-10 gap-y-2 md:grid-cols-[1fr_4fr]">
          <h2 className={labelClasses}>{label}</h2>
          <ul className="flex flex-wrap gap-x-[0.5em] font-black italic font-condensed text-[clamp(32px,5.21vw,75px)] leading-[1.1]">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="grid items-baseline gap-x-10 gap-y-2 md:grid-cols-[1fr_4fr]">
        <h2 className={labelClasses}>certifications</h2>
        <ul className="flex flex-col gap-2 font-medium font-semicondensed text-[clamp(17px,1.4vw,20px)] leading-normal">
          {usr.certifications.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </div>
  </SectionPage>
);

export default Usr;
