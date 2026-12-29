import React from 'react';

/**
 * Carries the black ground under the browser's own toolbar. Safari on iPhone
 * floats its toolbar over the page and colours the strip behind it from an
 * opaque fixed element at that edge, or from the yellow page if there is none.
 * Only for pages whose first screen ends in ground, where it can't be seen.
 */
const Ground: React.FC = () => <div className="fixed inset-x-0 bottom-0 h-4 bg-portfolio-black" />;

export default Ground;
