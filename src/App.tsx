import React from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Dev from './pages/Dev';
import Etc from './pages/Etc';
import NotFound from './pages/NotFound';

function App() {
  // Served from /portfolio on GitHub Pages, from / in development.
  // PUBLIC_URL carries the homepage field and is empty locally.
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dev" element={<Dev />} />
        <Route path="/etc" element={<Etc />} />
        <Route path="/about" element={<About />} />
        {/* /usr was folded into /about; this keeps old links working. */}
        <Route path="/usr" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
