import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'center' | 'start';
};

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: Props) {
  return (
    <div
      className={`reveal max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-start'}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-navy-900 dark:text-white sm:text-4xl md:text-[2.6rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-navy-600 dark:text-navy-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
