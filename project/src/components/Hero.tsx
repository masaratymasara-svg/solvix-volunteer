import { ArrowRight, ArrowDown, Sparkles, Heart, Users, HandHeart } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const STATS = [
  { value: '1,200+', key: 'volunteers', icon: Users },
  { value: '85+', key: 'initiatives', icon: Sparkles },
  { value: '15K+', key: 'impact', icon: Heart },
  { value: '12', key: 'regions', icon: HandHeart },
] as const;

export function Hero() {
  const { t } = useApp();

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* Background mesh + grid */}
      <div className="absolute inset-0 -z-20 bg-mesh dark:bg-mesh-dark" />
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] opacity-60 dark:opacity-30" />

      {/* Floating decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-32 -z-10 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-80 w-80 rounded-full bg-navy-400/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 -z-10 h-64 w-64 rounded-full bg-accent-400/10 blur-3xl animate-float-slow" />

      <div className="container-x">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Badge */}
          <div className="animate-fade-down inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-orange-600 dark:text-orange-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-orange-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
            </span>
            {t.hero.badge}
          </div>

          {/* Name as H2 — centered, bold, clear */}
          <h2 className="animate-fade-up animate-delay-100 mt-7 font-display text-6xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-7xl md:text-8xl">
            <span className="text-gradient">{t.hero.name}</span>
          </h2>

          {/* Tagline */}
          <p className="animate-fade-up animate-delay-200 mt-4 font-display text-2xl font-semibold text-navy-800 dark:text-navy-100 sm:text-3xl md:text-4xl">
            {t.hero.tagline}
          </p>

          {/* Description */}
          <p className="animate-fade-up animate-delay-300 mt-6 max-w-2xl text-base leading-relaxed text-navy-600 dark:text-navy-300 sm:text-lg">
            {t.hero.description}
          </p>

          {/* Buttons */}
          <div className="animate-fade-up animate-delay-400 mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a href="#about" className="btn-primary group">
              {t.hero.readMore}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost">
              {t.hero.joinNow}
            </a>
          </div>

          {/* Scroll cue */}
          <a
            href="#about"
            aria-label="Scroll to about"
            className="animate-fade-in animate-delay-700 mt-14 flex flex-col items-center gap-1 text-navy-400 transition-colors hover:text-orange-500"
          >
            <span className="text-[11px] font-medium uppercase tracking-widest">
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </a>
        </div>

        {/* Stats strip */}
        <div className="animate-fade-up animate-delay-500 mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.key}
                className="group rounded-2xl glass p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/10"
              >
                <Icon className="mx-auto h-6 w-6 text-orange-500 transition-transform duration-300 group-hover:scale-110" />
                <div className="mt-3 font-display text-2xl font-bold text-navy-900 dark:text-white">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium text-navy-500 dark:text-navy-400">
                  {t.hero.stats[s.key]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
