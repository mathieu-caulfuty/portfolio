import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { menu, close } from '../assets';

const Navbar = ({ isLight, toggleTheme }) => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (link) => {
    setActive(link.title);
    setToggle(false);

    const scrollToSection = () => {
      const el = document.getElementById(link.id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollToSection, 100);
    } else {
      scrollToSection();
    }
  };

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 transition-colors backdrop-blur-md ${
        isLight
          ? 'bg-white/80 border-b border-slate-200/70'
          : 'bg-[#030712]/80 border-b border-white/10'
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}
        >
          <p className={`${isLight ? 'text-slate-900' : 'text-white'} text-[18px] font-bold cursor-pointer`}>
            Mathieu <span className="text-[#0052FF]">Caulfuty</span>
          </p>
        </Link>

        {/* Desktop Nav */}
        <ul className="list-none hidden sm:flex flex-row gap-10 items-center">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.title
                  ? 'text-[#0052FF] font-semibold'
                  : isLight
                  ? 'text-slate-700 hover:text-[#0052FF]'
                  : 'text-slate-300 hover:text-white'
              } text-[18px] font-medium cursor-pointer transition-colors`}
              onClick={() => handleNavClick(link)}
            >
              <span>{link.title}</span>
            </li>
          ))}

          <li>
            <button
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Dark mode' : 'Light mode'}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-secondary/30 hover:border-[#0052FF] transition-colors"
            >
              <span className="text-xl">{isLight ? '🌙' : '☀️'}</span>
            </button>
          </li>
        </ul>

        {/* Mobile Nav */}
        <div className="sm:hidden flex flex-1 justify-end items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-secondary/30"
          >
            <span className="text-xl">{isLight ? '🌙' : '☀️'}</span>
          </button>

          <img
            src={toggle ? close : menu}
            alt="menu"
            className={`w-[28px] h-[28px] object-contain cursor-pointer ${isLight ? 'invert' : ''}`}
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? 'hidden' : 'flex'
            } p-6 absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl border shadow-lg ${
              isLight
                ? 'bg-white border-slate-200'
                : 'bg-[#111827] border-[#0052FF]/20'
            }`}
          >
            <ul className="list-none flex justify-end items-start flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className={`${
                    active === link.title
                      ? 'text-[#0052FF] font-semibold'
                      : isLight
                      ? 'text-slate-700 hover:text-[#0052FF]'
                      : 'text-slate-300 hover:text-white'
                  } font-medium cursor-pointer text-[16px] transition-colors`}
                  onClick={() => handleNavClick(link)}
                >
                  <span>{link.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;