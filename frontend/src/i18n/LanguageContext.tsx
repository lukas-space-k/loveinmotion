import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import de from './de.json';
import en from './en.json';
import es from './es.json';

export type Language = 'de' | 'en' | 'es';

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

const translations: Record<Language, Record<string, string>> = { de, en, es };

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

function getInitialLang(): Language {
  const stored = localStorage.getItem('lang');
  if (stored === 'de' || stored === 'en' || stored === 'es') return stored;
  const browser = navigator.language.slice(0, 2);
  if (browser === 'de' || browser === 'en' || browser === 'es') return browser;
  return 'de';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    localStorage.setItem('lang', l);
    document.documentElement.lang = l;
  }, []);

  const t = useCallback(
    (key: string): string => translations[lang][key] ?? translations.de[key] ?? key,
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
