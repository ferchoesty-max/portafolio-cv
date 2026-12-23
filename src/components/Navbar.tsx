import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale, Theme } from '../types/portfolio';

interface NavbarProps {
  locale: Locale;
  theme: Theme;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

const SECTION_IDS = ['proyectos', 'stack', 'trayectoria', 'contacto'] as const;

export function Navbar({
  locale,
  theme,
  onToggleLocale,
  onToggleTheme,
  onOpenPalette
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('proyectos');

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY >= scrollable - 64) {
        setActiveSection('contacto');
        return;
      }

      const scrollY = window.scrollY + 160;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'proyectos', href: '#proyectos', label: UI_COPY.nav.projects[locale] },
    { id: 'stack', href: '#stack', label: UI_COPY.nav.skills[locale] },
    { id: 'trayectoria', href: '#trayectoria', label: UI_COPY.nav.experience[locale] },
    { id: 'contacto', href: '#contacto', label: UI_COPY.nav.contact[locale] }
  ];

  const cvHref = PROFILE.cvFiles[locale];
  const isDark = theme === 'dark';
  const themeLabel = isDark
    ? locale === 'es'
      ? 'Cambiar a modo claro'
      : 'Switch to light mode'
    : locale === 'es'
      ? 'Cambiar a modo oscuro'
      : 'Switch to dark mode';

  const ghost =
    'tactile-press inline-flex min-h-10 min-w-10 items-center justify-center rounded-[10px] border border-line bg-surface text-muted hover:border-accent hover:text-ink';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label={PROFILE.shortName}
          className="group flex min-w-0 items-center gap-2.5 text-ink transition-colors hover:text-accent"
        >
          <span className="font-display inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-ink transition-transform duration-150 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="font-display hidden truncate text-sm font-bold tracking-tight min-[420px]:block sm:text-base">
            {PROFILE.shortName}
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-line bg-surface p-1 md:flex"
          aria-label="Navegación principal"
        >
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-surface-2"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenPalette}
            className={`${ghost} gap-2 px-3 text-xs font-medium`}
            aria-label={locale === 'es' ? 'Abrir buscador rápido (Ctrl+K)' : 'Open command palette (Ctrl+K)'}
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="font-mono-tech rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-semibold text-ink">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
            className={ghost}
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="tactile-press font-mono-tech relative inline-flex min-h-10 items-center rounded-[10px] border border-line bg-surface p-1 text-[11px] font-semibold hover:border-accent"
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            <span
              className={`relative z-10 rounded-lg px-2 py-1 transition-colors ${
                locale === 'es' ? 'text-accent-ink' : 'text-muted'
              }`}
            >
              {locale === 'es' && (
                <motion.span
                  layoutId="locale-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-accent"
                />
              )}
              <span className="relative z-10">ES</span>
            </span>
            <span
              className={`relative z-10 rounded-lg px-2 py-1 transition-colors ${
                locale === 'en' ? 'text-accent-ink' : 'text-muted'
              }`}
            >
              {locale === 'en' && (
                <motion.span
                  layoutId="locale-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-accent"
                />
              )}
              <span className="relative z-10">EN</span>
            </span>
          </button>

          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press inline-flex min-h-10 items-center gap-2 rounded-[10px] bg-accent px-3.5 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
          >
            <TechIcon name="PDF" size={16} />
            <span>{UI_COPY.nav.downloadCv[locale]}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            className={`${ghost} min-h-11 min-w-11`}
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className={`${ghost} font-mono-tech min-h-11 min-w-11 px-2.5 text-xs font-semibold`}
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`${ghost} min-h-11 min-w-11`}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? UI_COPY.nav.menuClose[locale] : UI_COPY.nav.menuOpen[locale]}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="mb-1 flex min-h-11 items-center justify-between rounded-[10px] border border-line bg-bg px-3 text-sm font-medium text-muted hover:text-ink"
              aria-label={locale === 'es' ? 'Abrir buscador rápido' : 'Open command palette'}
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'es' ? 'Buscar proyectos o CV...' : 'Search projects or Resume...'}</span>
              </span>
              <kbd className="font-mono-tech rounded bg-surface-2 px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                ⌘K
              </kbd>
            </button>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveSection(item.id);
                  setMenuOpen(false);
                }}
                className="flex min-h-11 items-center rounded-[10px] px-3 text-sm font-medium text-muted hover:bg-surface-2 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="tactile-press mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
            >
              <TechIcon name="PDF" size={18} />
              <span>{UI_COPY.nav.downloadCv[locale]}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
