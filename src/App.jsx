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
          isLight
            ? 'light bg-slate-50 bg-hero-pattern-light'
            : 'dark bg-primary bg-hero-pattern'
        } relative z-0 min-h-screen bg-cover bg-center bg-no-repeat bg-fixed transition-colors duration-300`}
      >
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