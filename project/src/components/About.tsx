import { Check, Quote } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { SectionHeading } from './SectionHeading';

const IMAGE_URL =
  'https://images.pexels.com/photos/6994869/pexels-photo-6994869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const IMAGE_URL_2 =
  'https://images.pexels.com/photos/7156187/pexels-photo-7156187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div className="absolute right-0 top-20 -z-10 h-72 w-72 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="container-x">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Images */}
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/10">
              <img
                src={IMAGE_URL}
                alt={t.about.imageAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
            </div>

            {/* Floating second image */}
            <div className="absolute -bottom-8 ltr:-right-6 rtl:-left-6 w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl dark:border-navy-900 sm:w-52">
              <img
                src={IMAGE_URL_2}
                alt={t.about.imageAlt}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>

            {/* Floating quote card */}
            <div className="absolute -top-6 ltr:-left-4 rtl:-right-4 max-w-[14rem] rounded-2xl glass p-4 shadow-lg">
              <Quote className="h-5 w-5 text-orange-500" />
              <p className="mt-2 text-xs font-semibold leading-relaxed text-navy-700 dark:text-navy-200">
                {t.hero.tagline}
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="reveal">
            <p className="font-display text-xl font-semibold leading-relaxed text-navy-800 dark:text-navy-100">
              {t.about.lead}
            </p>
            <p className="mt-5 text-base leading-relaxed text-navy-600 dark:text-navy-300">
              {t.about.body}
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600 dark:text-navy-300">
              {t.about.body2}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {t.about.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl bg-navy-50 p-3 dark:bg-navy-900/50"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange-500 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm font-medium text-navy-700 dark:text-navy-200">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
