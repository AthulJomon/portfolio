import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Placeholder from './pages/Placeholder';
import { NAV_ITEMS } from './components/NavLinks';

function App() {
  // Served from /portfolio on GitHub Pages, from / in development.
  // PUBLIC_URL carries the homepage field and is empty locally.
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Destinations aren't in the Figma yet — see Placeholder. */}
        {NAV_ITEMS.map(({ label, to }) => (
          <Route key={to} path={to} element={<Placeholder title={label} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
