import React from 'react';

/**
 * The horizon from the Figma frame. Position it against the bottom of a
 * `relative` parent.
 *
 * 199/1440 = 13.82vw reproduces the frame's band height and ties it to
 * viewport width the way the design does. The source asset is 1250×199, so
 * object-cover scales it to 1440×229 and centre-crops 15px off each edge —
 * that is exactly what Figma renders, and it costs 0.1px off the figure's
 * head, which sits at source row 13 against a 13.1px crop.
 */
const Landscape: React.FC = () => (
  <img
    src={`${process.env.PUBLIC_URL}/landscape.png`}
    alt=""
    aria-hidden="true"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-[13.82vw] w-full select-none object-cover"
  />
);

export default Landscape;
