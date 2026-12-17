import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { menu, close } from '../assets';
import { useLanguage } from '../context/LanguageContext';

const Navbar = ({ isLight, toggleTheme }) => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (link) => {
    setActive(link.id);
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

  const getLinkTitle = (link) =>
    typeof link.title === 'string' ? link.title : link.title[lang] || link.title.en;

  const langSwitcher = (
    <div
      className={`inline-flex items-center p-0.5 rounded-full border text-xs font-semibold ${
        isLight
          ? 'bg-slate-100 border-slate-200'
          : 'bg-[#111827] border-secondary/30'
      }`}
    >
      <button
        type="button"
        onClick={() => toggleLang('fr')}
        aria-label="Passer en français"
        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
          lang === 'fr'
            ? 'bg-[#0052FF] text-white'
            : isLight
            ? 'text-slate-600 hover:text-slate-900'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => toggleLang('en')}
        aria-label="Switch to English"
        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#0052FF] text-white'
            : isLight
            ? 'text-slate-600 hover:text-slate-900'
            : 'text-slate-400 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );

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
        <ul className="list-none hidden sm:flex flex-row gap-8 items-center">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`${
                active === link.id
                  ? 'text-[#0052FF] font-semibold'
                  : isLight
                  ? 'text-slate-700 hover:text-[#0052FF]'
                  : 'text-slate-300 hover:text-white'
              } text-[18px] font-medium cursor-pointer transition-colors`}
              onClick={() => handleNavClick(link)}
            >
              <span>{getLinkTitle(link)}</span>
            </li>
          ))}

          <li>{langSwitcher}</li>

          <li>
            <button
              onClick={toggleTheme}
              aria-label={
                lang === 'fr'
                  ? isLight
                    ? 'Passer en mode sombre'
                    : 'Passer en mode clair'
                  : isLight
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
              title={
                lang === 'fr'
                  ? isLight
                    ? 'Mode sombre'
                    : 'Mode clair'
                  : isLight
                  ? 'Dark mode'
                  : 'Light mode'
              }
              className="w-10 h-10 rounded-full flex items-center justify-center border border-secondary/30 hover:border-[#0052FF] transition-colors cursor-pointer"
            >
              <span className="text-xl">{isLight ? '☀️' : '🌙'}</span>
            </button>
          </li>
        </ul>

        {/* Mobile Nav */}
        <div className="sm:hidden flex flex-1 justify-end items-center gap-3">
          {langSwitcher}

          <button
            onClick={toggleTheme}
            aria-label={
              lang === 'fr'
                ? isLight
                  ? 'Passer en mode sombre'
                  : 'Passer en mode clair'
                : isLight
                ? 'Switch to dark mode'
                : 'Switch to light mode'
            }
            className="w-9 h-9 rounded-full flex items-center justify-center border border-secondary/30"
          >
            <span className="text-lg">{isLight ? '☀️' : '🌙'}</span>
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
                    active === link.id
                      ? 'text-[#0052FF] font-semibold'
                      : isLight
                      ? 'text-slate-700 hover:text-[#0052FF]'
                      : 'text-slate-300 hover:text-white'
                  } font-medium cursor-pointer text-[16px] transition-colors`}
                  onClick={() => handleNavClick(link)}
                >
                  <span>{getLinkTitle(link)}</span>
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