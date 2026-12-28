import React from 'react';

interface MarqueeProps {
  /** Phrase to repeat. Keep the trailing space — it separates the repetitions. */
  text?: string;
  /** Repetitions per copy. The design draws the phrase three times. */
  repeat?: number;
  className?: string;
}

/**
 * Infinite left-scrolling headline.
 *
 * The two Figma frames (Desktop - 1 and Desktop - 2) are the same screen at two
 * points in this animation — the headline sits at x=0 in one and x=-1672 in the
 * other. That offset is a mid-animation snapshot, not the loop length: the seam
 * only disappears if the track travels exactly one full copy, which is what
 * rendering the group twice and translating -50% achieves.
 */
const Marquee: React.FC<MarqueeProps> = ({
  text = 'this is a portfolio of athul jomon // ',
  repeat = 3,
  className = '',
}) => {
  const group = text.repeat(repeat);

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee will-change-transform max-sm:[animation-duration:36s]">
        {/* 75px on the 1440px frame → 5.21vw. Phones get larger type than that ratio
            gives, and a slower loop so the words stay readable on a narrow screen. */}
        <span className="font-display font-black italic font-expanded whitespace-pre text-portfolio-black text-[clamp(38px,11vw,44px)] sm:text-[clamp(40px,5.21vw,75px)] leading-none">
          {group}
        </span>
        <span
          aria-hidden="true"
          className="font-display font-black italic font-expanded whitespace-pre text-portfolio-black text-[clamp(38px,11vw,44px)] sm:text-[clamp(40px,5.21vw,75px)] leading-none"
        >
          {group}
        </span>
      </div>
    </div>
  );
};

export default Marquee;
