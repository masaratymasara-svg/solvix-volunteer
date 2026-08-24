import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, Languages } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useScrolledPast } from '@/hooks/useScroll';
import { Logo } from './Logo';

const SECTIONS = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'goals', key: 'goals' },
  { id: 'contact', key: 'contact' },
] as const;

export function Navbar() {
  const { t, theme, toggleTheme, toggleLang } = useApp();
  const scrolled = useScrolledPast(40);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const navLink = (key: (typeof SECTIONS)[number]['key'], id: string) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={`relative px-1 py-2 text-sm font-medium transition-colors duration-300 ${
        active === id
          ? 'text-orange-500'
          : 'text-navy-700 hover:text-orange-500 dark:text-navy-200 dark:hover:text-orange-400'
      }`}
    >
      {t.nav[key]}
      <span
        className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-orange-500 transition-all duration-300 ${
          active === id ? 'w-full' : 'w-0'
        }`}
      />
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-sm py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <nav className="container-x flex items-center justify-between gap-4">
        {/* Logo on the LEFT */}
        <a href="#home" className="shrink-0 transition-transform hover:scale-[1.03]">
          <Logo />
        </a>

        {/* Nav links CENTER-RIGHT */}
        <div className="hidden items-center gap-8 lg:flex">
          {SECTIONS.map((s) => navLink(s.key, s.id))}
        </div>

        {/* Controls on the FAR RIGHT */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label={t.lang.toggle}
            className="group inline-flex items-center gap-1.5 rounded-full border border-navy-200 px-3 py-2 text-xs font-semibold text-navy-700 transition-all hover:border-orange-400 hover:text-orange-500 dark:border-navy-700 dark:text-navy-200 dark:hover:text-orange-400"
          >
            <Languages className="h-4 w-4" />
            <span>{t.lang.switchTo}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label={t.theme.toggle}
            className="grid h-9 w-9 place-items-center rounded-full border border-navy-200 text-navy-700 transition-all hover:border-orange-400 hover:text-orange-500 dark:border-navy-700 dark:text-navy-200 dark:hover:text-orange-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden btn-primary !px-5 !py-2.5 sm:inline-flex"
          >
            {t.nav.getStarted}
          </a>

          <button
            onClick={() => setOpen((p) => !p)}
            aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-navy-200 text-navy-700 dark:border-navy-700 dark:text-navy-200 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-x mt-3 flex flex-col gap-1 rounded-2xl glass p-4">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                active === s.id
                  ? 'bg-orange-500/10 text-orange-500'
                  : 'text-navy-700 hover:bg-navy-100 dark:text-navy-200 dark:hover:bg-navy-800'
              }`}
            >
              {t.nav[s.key]}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            {t.nav.getStarted}
          </a>
        </div>
      </div>
    </header>
  );
}
