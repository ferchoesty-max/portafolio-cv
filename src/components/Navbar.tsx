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

const SECTION_IDS = ['proyectos', 'trayectoria', 'stack', 'contacto'] as const;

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
    { id: 'trayectoria', href: '#trayectoria', label: UI_COPY.nav.experience[locale] },
    { id: 'stack', href: '#stack', label: UI_COPY.nav.skills[locale] },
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-slate-950 transition-colors hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400"
        >
          <span className="font-mono-tech inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b0d12] text-sm font-semibold text-white shadow-xs transition-transform duration-150 group-hover:scale-105 dark:bg-blue-600">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold leading-tight tracking-tight sm:text-base">
              {PROFILE.shortName}
            </span>
            <span className="font-mono-tech hidden text-[10px] font-medium text-zinc-500 sm:block dark:text-slate-400">
              DICIS · Full-Stack & Cloud
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-white/80 p-1 md:flex dark:bg-[#111520]/90"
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
                  active
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0b0d12] dark:bg-blue-600"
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
            className="tactile-press inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-white px-3 text-xs font-medium text-zinc-600 hover:border-zinc-400 hover:text-zinc-950 dark:bg-[#111520] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
            aria-label={locale === 'es' ? 'Abrir buscador rápido (Ctrl+K)' : 'Open command palette (Ctrl+K)'}
          >
            <Search className="h-3.5 w-3.5 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
            <kbd className="font-mono-tech rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-slate-800 dark:text-slate-200">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
            className="tactile-press inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 dark:bg-[#111520] dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="tactile-press font-mono-tech relative inline-flex min-h-[38px] items-center rounded-xl border border-[var(--border-strong)] bg-white p-1 text-[11px] font-semibold dark:bg-[#111520]"
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            <span
              className={`relative z-10 rounded-lg px-2 py-1 transition-colors ${
                locale === 'es' ? 'text-white' : 'text-zinc-600 dark:text-slate-300'
              }`}
            >
              {locale === 'es' && (
                <motion.span
                  layoutId="locale-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-blue-600"
                />
              )}
              <span className="relative z-10">ES</span>
            </span>
            <span
              className={`relative z-10 rounded-lg px-2 py-1 transition-colors ${
                locale === 'en' ? 'text-white' : 'text-zinc-600 dark:text-slate-300'
              }`}
            >
              {locale === 'en' && (
                <motion.span
                  layoutId="locale-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-blue-600"
                />
              )}
              <span className="relative z-10">EN</span>
            </span>
          </button>

          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#0b0d12] px-3.5 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white"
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
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-white text-zinc-700 dark:bg-[#111520] dark:text-slate-100"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="font-mono-tech inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-white px-2.5 text-xs font-semibold text-zinc-800 dark:bg-[#111520] dark:text-slate-100"
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a español'}
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border-strong)] bg-white text-zinc-900 dark:bg-[#111520] dark:text-slate-100"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? UI_COPY.nav.menuClose[locale] : UI_COPY.nav.menuOpen[locale]}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-white px-4 py-4 md:hidden dark:bg-[#111520]">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="mb-1 flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:bg-[#161b28] dark:text-slate-200 dark:hover:text-white"
              aria-label={locale === 'es' ? 'Abrir buscador rápido' : 'Open command palette'}
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-4 w-4 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
                <span>{locale === 'es' ? 'Buscar proyectos o CV...' : 'Search projects or Resume...'}</span>
              </span>
              <kbd className="font-mono-tech rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-slate-800 dark:text-slate-300">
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
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0b0d12] px-4 text-sm font-semibold text-white dark:bg-blue-600"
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
