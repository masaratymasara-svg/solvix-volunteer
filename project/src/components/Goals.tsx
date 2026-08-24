import { Users, Building2, TrendingUp, Eye } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from './SectionHeading';

const ICONS = [Users, Building2, TrendingUp, Eye];

export function Goals() {
  const { t } = useApp();

  return (
    <section
      id="goals"
      className="relative overflow-hidden bg-navy-50 py-24 dark:bg-navy-900/30 sm:py-28"
    >
      <div className="absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="container-x">
        <SectionHeading
          eyebrow={t.goals.eyebrow}
          title={t.goals.title}
          subtitle={t.goals.subtitle}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.goals.items.map((goal, i) => {
            const Icon = ICONS[i] ?? Users;
            return (
              <div
                key={i}
                className="reveal group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-navy-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/10 dark:bg-navy-900 dark:ring-navy-800"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {/* Number watermark */}
                <span className="pointer-events-none absolute -top-2 ltr:right-3 rtl:left-3 font-display text-7xl font-extrabold text-navy-100 transition-colors duration-500 group-hover:text-orange-100 dark:text-navy-800 dark:group-hover:text-orange-500/20">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="relative">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/30 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900 dark:text-white">
                    {goal.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                    {goal.desc}
                  </p>
                </div>

                {/* Bottom accent bar */}
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
