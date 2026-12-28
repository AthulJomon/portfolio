import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Dev from './pages/Dev';
import Placeholder from './pages/Placeholder';
import { NAV_ITEMS } from './components/NavLinks';

function App() {
  // Served from /portfolio on GitHub Pages, from / in development.
  // PUBLIC_URL carries the homepage field and is empty locally.
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dev" element={<Dev />} />
        <Route path="/about" element={<About />} />
        {/* Not designed yet — see Placeholder. */}
        {NAV_ITEMS.filter(({ to }) => to !== '/dev' && to !== '/about').map(({ label, to }) => (
          <Route key={to} path={to} element={<Placeholder title={label} />} />
        ))}
      </Routes>
    </Router>
  );
}

export default App;
