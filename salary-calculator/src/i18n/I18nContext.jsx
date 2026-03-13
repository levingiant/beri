import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from './en';
import he from './he';

const LANGS = { en, he };
export const LANG_LIST = Object.entries(LANGS).map(([code, t]) => ({ code, label: t.languageName, short: t.language }));
const STORAGE_KEY = 'salary-calculator-lang';

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'en';
    } catch {
      return 'en';
    }
  });

  const translations = LANGS[lang] || en;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = translations.locale;
    document.documentElement.dir = translations.dir;
  }, [lang, translations]);

  const t = useCallback(
    (key, params) => {
      let value = translations[key] ?? key;
      if (typeof value === 'string' && params) {
        Object.entries(params).forEach(([k, v]) => {
          value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
        });
      }
      return value;
    },
    [translations],
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'he' : 'en'));
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, toggleLang, translations }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
