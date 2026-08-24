import { Mail, Phone, Facebook, Instagram, MessageCircle, Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Logo } from './Logo';

const EMAIL = 'solvixteam@gmail.com';
const PHONE = '+249924133783';
const WHATSAPP_LINK = `https://wa.me/249924133783`;

const NAV_KEYS = ['home', 'about', 'goals', 'contact'] as const;

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-200">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-20" />
      <div className="absolute -top-24 left-1/3 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="container-x relative py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo textClassName="!text-white" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
              {t.footer.tagline}
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Facebook, href: 'https://facebook.com/solvix', label: 'Facebook' },
                { icon: Instagram, href: 'https://instagram.com/solvix', label: 'Instagram' },
                { icon: MessageCircle, href: WHATSAPP_LINK, label: 'WhatsApp' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl bg-navy-800 text-navy-200 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_KEYS.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className="text-sm text-navy-300 transition-colors hover:text-orange-400"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2.5 text-sm text-navy-300 transition-colors hover:text-orange-400"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="break-all">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-2.5 text-sm text-navy-300 transition-colors hover:text-orange-400"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-6 sm:flex-row">
          <p className="text-xs text-navy-400">
            © {year} Solvix. {t.footer.rights}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-navy-400">
            {t.footer.madeWith}
            <Heart className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
