import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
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

  return (
    <footer id="contacto" className="border-t border-slate-800 bg-[#0b0d12] py-16 text-slate-100 dark:bg-[#07090e]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-400">
              {UI_COPY.contact.eyebrow[locale]}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {UI_COPY.contact.heading[locale]}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {UI_COPY.contact.subheading[locale]}
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-500"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? UI_COPY.contact.copiedEmail[locale] : UI_COPY.contact.copyEmail[locale]}</span>
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#131720] px-4 text-sm font-semibold text-slate-100 hover:border-slate-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.contact.sendEmail[locale]}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PROFILE.cvFiles.es}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-700 bg-[#131720] px-3.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
              >
                <TechIcon name="PDF" size={16} surface="dark" />
                <span>{UI_COPY.contact.cvEs[locale]}</span>
              </a>

              <a
                href={PROFILE.cvFiles.en}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-700 bg-[#131720] px-3.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
              >
                <TechIcon name="PDF" size={16} surface="dark" />
                <span>{UI_COPY.contact.cvEn[locale]}</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-700 bg-[#131720] px-3.5 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white"
              >
                <TechIcon name="GitHub" size={16} surface="dark" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.email}
          </p>
          <p>
            {locale === 'es'
              ? 'Los nombres y logotipos de productos son marcas registradas de sus respectivos propietarios.'
              : 'Product names and logos are trademarks of their owners.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
