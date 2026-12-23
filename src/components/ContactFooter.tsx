import { useState } from 'react';
import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { DESIGN_CREDITS, UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface ContactFooterProps {
  locale: Locale;
}

export function ContactFooter({ locale }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const primary =
    'tactile-press inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-ink hover:bg-accent-hover';
  const ghost =
    'tactile-press inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink hover:border-accent';
  const small =
    'tactile-press inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent';
  const creditLink = 'underline underline-offset-2 hover:text-ink';
  const navLinks = [
    { href: '#proyectos', label: UI_COPY.nav.projects[locale] },
    { href: '#stack', label: UI_COPY.nav.skills[locale] },
    { href: '#trayectoria', label: UI_COPY.nav.experience[locale] },
    { href: '#contacto', label: UI_COPY.nav.contact[locale] }
  ];

  return (
    <footer id="contacto" className="border-t border-line bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface bg-dot-grid px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 max-w-full -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-ink">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="font-mono-tech mt-6 text-[11px] uppercase tracking-[0.32em] text-accent">
              {UI_COPY.contact.eyebrow[locale]}
            </p>
            <h2 className="font-display mt-3 text-3xl text-ink sm:text-4xl">{UI_COPY.contact.heading[locale]}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">{UI_COPY.contact.subheading[locale]}</p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={handleCopyEmail} className={primary}>
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span>{copied ? UI_COPY.contact.copiedEmail[locale] : UI_COPY.contact.copyEmail[locale]}</span>
              </button>
              <a href={`mailto:${PROFILE.email}`} className={ghost}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.contact.sendEmail[locale]}</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              <a href={PROFILE.cvFiles.es} target="_blank" rel="noopener noreferrer" className={small}>
                <TechIcon name="PDF" size={16} />
                <span>{UI_COPY.contact.cvEs[locale]}</span>
              </a>
              <a href={PROFILE.cvFiles.en} target="_blank" rel="noopener noreferrer" className={small}>
                <TechIcon name="PDF" size={16} />
                <span>{UI_COPY.contact.cvEn[locale]}</span>
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className={small}>
                <TechIcon name="GitHub" size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <a href="#inicio" className="group flex min-w-0 items-center gap-2.5 text-ink transition-colors hover:text-accent">
              <span className="font-display inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-ink">
                {PROFILE.initials}
              </span>
              <span className="font-display truncate text-base font-bold tracking-tight">{PROFILE.shortName}</span>
            </a>

            <nav aria-label={locale === 'es' ? 'Enlaces del pie de página' : 'Footer links'}>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="inline-flex min-h-10 items-center hover:text-ink">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="min-w-0 divide-y divide-line rounded-xl border border-line bg-surface text-sm text-ink">
              <li className="flex min-w-0 items-center gap-2.5 px-4 py-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{PROFILE.email}</span>
              </li>
              <li className="flex min-w-0 items-center gap-2.5 px-4 py-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0 break-words">{PROFILE.location[locale]}</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 h-px bg-line" />

          <div className="mt-6 flex flex-col gap-6 text-xs text-muted lg:flex-row lg:justify-between">
            <div className="min-w-0 space-y-1.5 lg:max-w-md">
              <p>
                © {new Date().getFullYear()} {PROFILE.fullName}
              </p>
              <p>
                {locale === 'es'
                  ? 'Los nombres y logotipos de productos son marcas registradas de sus respectivos propietarios.'
                  : 'Product names and logos are trademarks of their owners.'}
              </p>
            </div>
            <p className="min-w-0 break-words leading-relaxed lg:max-w-xl lg:text-right">
              {UI_COPY.contact.credits[locale]}{' '}
              {DESIGN_CREDITS.files.map((file, i) => (
                <span key={file.url}>
                  {i > 0 && ', '}
                  <a href={file.url} target="_blank" rel="noopener noreferrer" className={creditLink}>
                    {file.title}
                  </a>
                </span>
              ))}
              {'. '}
              <a href={DESIGN_CREDITS.licenseUrl} target="_blank" rel="noopener noreferrer" className={creditLink}>
                {UI_COPY.contact.licenseLabel[locale]}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
