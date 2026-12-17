import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGES } from './languages';
import { en } from './translations/en';
import { ta } from './translations/ta';
import { kn } from './translations/kn';
import { te } from './translations/te';
import { hi } from './translations/hi';

const TRANSLATIONS = { en, ta, kn, te, hi };
const STORAGE_KEY = 'bhoomi_nm_language';

const LanguageContext = createContext({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: en,
  languages: LANGUAGES,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // Ignore storage access errors in restricted modes
    }
    return DEFAULT_LANGUAGE;
  });

  const setLang = (code) => {
    if (!TRANSLATIONS[code]) return;
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang] || en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
