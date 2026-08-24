import { useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MessageCircle,
  Facebook,
  Instagram,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { supabase } from '@/lib/supabase';
import { SectionHeading } from './SectionHeading';

const EMAIL = 'solvixteam@gmail.com';
const PHONE = '+249924133783';
const PHONE_DIGITS = '249924133783';
const WHATSAPP_LINK = `https://wa.me/${PHONE_DIGITS}`;
const FACEBOOK_LINK = 'https://facebook.com/solvix';
const INSTAGRAM_LINK = 'https://instagram.com/solvix';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const { t } = useApp();
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    try {
      if (!supabase) throw new Error('Database not configured');
      const { error } = await supabase.from('contact_messages').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });
      if (error) throw error;
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const channels = [
    {
      icon: Mail,
      label: t.contact.email,
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      color: 'from-orange-400 to-orange-600',
    },
    {
      icon: MessageCircle,
      label: t.contact.whatsapp,
      value: PHONE,
      href: WHATSAPP_LINK,
      color: 'from-success-400 to-success-600',
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: PHONE,
      href: `tel:${PHONE}`,
      color: 'from-navy-500 to-navy-700',
    },
  ];

  const socials = [
    { icon: Facebook, label: t.contact.facebook, href: FACEBOOK_LINK, hover: 'hover:bg-[#1877F2]' },
    { icon: Instagram, label: t.contact.instagram, href: INSTAGRAM_LINK, hover: 'hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]' },
    { icon: MessageCircle, label: t.contact.whatsapp, href: WHATSAPP_LINK, hover: 'hover:bg-success-500' },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div className="absolute -left-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="container-x">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Left: contact channels */}
          <div className="reveal lg:col-span-2">
            <div className="space-y-4">
              {channels.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-navy-900 dark:ring-navy-800"
                  >
                    <span
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                        {c.label}
                      </div>
                      <div className="truncate text-sm font-bold text-navy-800 dark:text-navy-100">
                        {c.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Socials */}
            <div className="mt-6 rounded-2xl glass p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                {t.contact.social}
              </div>
              <div className="mt-3 flex gap-3">
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className={`grid h-11 w-11 place-items-center rounded-xl bg-navy-100 text-navy-700 transition-all duration-300 hover:-translate-y-1 hover:text-white dark:bg-navy-800 dark:text-navy-200 ${s.hover}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Location note */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-dashed border-navy-200 p-4 text-sm text-navy-500 dark:border-navy-700 dark:text-navy-400">
              <MapPin className="h-5 w-5 shrink-0 text-orange-500" />
              <span>Sudan — serving communities nationwide</span>
            </div>
          </div>

          {/* Right: message form */}
          <div className="reveal lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl bg-white p-7 shadow-lg ring-1 ring-navy-100 dark:bg-navy-900 dark:ring-navy-800 sm:p-9"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-400/10 blur-2xl" />
              <h3 className="relative font-display text-xl font-bold text-navy-900 dark:text-white">
                {t.contact.formTitle}
              </h3>

              <div className="relative mt-6 space-y-5">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-navy-700 dark:text-navy-200">
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl border border-navy-200 bg-navy-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-navy-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:focus:bg-navy-800"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-navy-700 dark:text-navy-200">
                    {t.contact.emailField}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full rounded-xl border border-navy-200 bg-navy-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-navy-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:focus:bg-navy-800"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-navy-700 dark:text-navy-200">
                    {t.contact.message}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-navy-200 bg-navy-50 px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-navy-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:focus:bg-navy-800"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 rtl:rotate-180" />
                      {t.contact.send}
                    </>
                  )}
                </button>

                {/* Status messages */}
                {status === 'success' && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-success-500/10 p-3.5 text-sm font-medium text-success-700 dark:text-success-400">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    {t.contact.success}
                  </div>
                )}
                {status === 'error' && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-error-500/10 p-3.5 text-sm font-medium text-error-600 dark:text-error-400">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {t.contact.error}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
