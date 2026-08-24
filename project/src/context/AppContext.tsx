import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { translations, type Dict, type Lang } from '@/i18n/translations';

type AppContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  t: Dict;
};

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = 'solvix-lang';
const THEME_KEY = 'solvix-theme';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(LANG_KEY);
  return saved === 'ar' || saved === 'en' ? saved : 'en';
}

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', translations[lang].dir);
    window.localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      toggleLang: () => setLangState((p) => (p === 'en' ? 'ar' : 'en')),
      theme,
      toggleTheme: () => setTheme((p) => (p === 'light' ? 'dark' : 'light')),
      t: translations[lang],
    }),
    [lang, theme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
