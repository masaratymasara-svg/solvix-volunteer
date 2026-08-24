import { ArrowUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useScrolledPast, useScrollProgress } from '@/hooks/useScroll';

export function ScrollToTop() {
  const { t } = useApp();
  const show = useScrolledPast(500);
  const progress = useScrollProgress();

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t.scrollTop}
      className={`group fixed bottom-6 ltr:right-6 rtl:left-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/40 transition-all duration-500 hover:bg-orange-600 hover:shadow-xl ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-16 opacity-0'
      }`}
    >
      {/* Scroll progress ring */}
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 22}
          strokeDashoffset={2 * Math.PI * 22 * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-150"
        />
      </svg>
      <ArrowUp className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
