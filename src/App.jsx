import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Works,
} from './components';
import ProjectDetail from './components/ProjectDetail';
import { Analytics } from '@vercel/analytics/react';

const App = () => {
  const [isLight, setIsLight] = useState(() => {
    return localStorage.getItem('theme') === 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }, [isLight]);

  const toggleTheme = () => {
    setIsLight((previousTheme) => !previousTheme);
  };

  return (
    <BrowserRouter>
      <div
        className={`${
          isLight ? 'light bg-slate-50' : 'dark bg-primary'
        } relative z-0 min-h-screen transition-colors duration-300`}
      >
        {/* Crisp mobile glow + desktop hero pattern (fixes iOS Safari bg-fixed zoom bug) */}
        <div
          aria-hidden="true"
          className={`fixed inset-0 -z-10 pointer-events-none bg-cover bg-center bg-no-repeat ${
            isLight
              ? 'bg-[radial-gradient(ellipse_at_top,_rgba(0,82,255,0.10),_transparent_65%)] md:bg-hero-pattern-light'
              : 'bg-[radial-gradient(ellipse_at_top,_rgba(0,82,255,0.22),_transparent_65%)] md:bg-hero-pattern'
          }`}
        />
        <Navbar isLight={isLight} toggleTheme={toggleTheme} />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero isLight={isLight} />
                <About isLight={isLight} />
                <Experience isLight={isLight} />
                <Works isLight={isLight} />
                <Contact isLight={isLight} />
              </>
            }
          />
          <Route path="/projects/:slug" element={<ProjectDetail isLight={isLight} />} />
        </Routes>
        <Analytics/>
      </div>
    </BrowserRouter>
  );
};

export default App;