import { HandHeart } from 'lucide-react';

type Props = {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
};

/** Solvix brand lockup — mark + wordmark. */
export function Logo({ className = '', iconClassName = '', textClassName = '' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/30 ${iconClassName}`}
      >
        <HandHeart className="h-5 w-5" strokeWidth={2.4} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
      </span>
      <span
        className={`font-display text-xl font-extrabold tracking-tight text-navy-900 dark:text-white ${textClassName}`}
      >
        Solvix
      </span>
    </span>
  );
}
