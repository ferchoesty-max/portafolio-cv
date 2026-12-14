import { useState } from 'react';
import { FileDown, Languages, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import type { Locale } from '../types/portfolio';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function Navbar({ locale, onToggleLocale }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#proyectos', label: UI_COPY.nav.projects[locale] },
    { href: '#trayectoria', label: UI_COPY.nav.experience[locale] },
    { href: '#stack', label: UI_COPY.nav.skills[locale] },
    { href: '#contacto', label: UI_COPY.nav.contact[locale] }
  ];

  const cvHref = PROFILE.cvFiles[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-slate-900 transition-colors hover:text-blue-600"
        >
          <span className="font-mono-tech inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
            {PROFILE.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleLocale}
            className="font-mono-tech inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50"
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            <Languages className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            <span>{locale === 'es' ? 'EN' : 'ES'}</span>
          </button>

          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-600"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.nav.downloadCv[locale]}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLocale}
            className="font-mono-tech inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-700"
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? UI_COPY.nav.menuClose[locale] : UI_COPY.nav.menuOpen[locale]}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.nav.downloadCv[locale]}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
