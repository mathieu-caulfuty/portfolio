import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('portfolio_lang');
    if (saved === 'fr' || saved === 'en') return saved;
    return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  });

  const toggleLang = (nextLang) => {
    const target = nextLang || (lang === 'fr' ? 'en' : 'fr');
    setLang(target);
    localStorage.setItem('portfolio_lang', target);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);