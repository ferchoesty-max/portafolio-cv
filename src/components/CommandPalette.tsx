import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Copy, CornerDownLeft, FileText, Hash, Languages, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { TechIcon } from './TechIcon';
import type { Locale, Project, Theme } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  theme: Theme;
  onClose: () => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: Project) => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'section' | 'project' | 'action' | 'pdf' | 'github';
  projectId?: string;
  run: () => void;
}

export function CommandPalette({
  open,
  locale,
  theme,
  onClose,
  onToggleLocale,
  onToggleTheme,
  onSelectProject
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  };

  const items: readonly PaletteItem[] = useMemo(() => {
    const jump = (hash: string) => {
      handleClose();
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    const projectItems: PaletteItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: locale === 'es' ? 'Proyectos' : 'Projects',
      label: project.title,
      hint: project.subtitle[locale],
      icon: 'project',
      projectId: project.id,
      run: () => {
        handleClose();
        onSelectProject(project);
      }
    }));

    return [
      {
        id: 'nav-projects',
        group: locale === 'es' ? 'Navegación' : 'Navigation',
        label: locale === 'es' ? 'Ir a Proyectos' : 'Jump to Projects',
        hint: '#proyectos',
        icon: 'section',
        run: () => jump('#proyectos')
      },
      {
        id: 'nav-stack',
        group: locale === 'es' ? 'Navegación' : 'Navigation',
        label: locale === 'es' ? 'Ir a Stack Técnico' : 'Jump to Technical Stack',
        hint: '#stack',
        icon: 'section',
        run: () => jump('#stack')
      },
      {
        id: 'nav-experience',
        group: locale === 'es' ? 'Navegación' : 'Navigation',
        label: locale === 'es' ? 'Ir a Trayectoria y Certificaciones' : 'Jump to Experience & Education',
        hint: '#trayectoria',
        icon: 'section',
        run: () => jump('#trayectoria')
      },
      {
        id: 'act-demo',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: locale === 'es' ? 'Abrir LabControl UG en vivo' : 'Open LabControl UG live demo',
        hint: 'labcontrol-ug-demo.onrender.com/auth-lab-dicis-0',
        icon: 'action',
        run: () => {
          handleClose();
          window.open('https://labcontrol-ug-demo.onrender.com/auth-lab-dicis-0', '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'act-cv-es',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: locale === 'es' ? 'Descargar CV en Español (PDF)' : 'Download Spanish Resume (PDF)',
        hint: 'CV_Fernando_Tolentino_ES.pdf',
        icon: 'pdf',
        run: () => {
          handleClose();
          window.open(PROFILE.cvFiles.es, '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'act-cv-en',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: locale === 'es' ? 'Descargar CV en Inglés (PDF)' : 'Download English Resume (PDF)',
        hint: 'CV_Fernando_Tolentino_EN.pdf',
        icon: 'pdf',
        run: () => {
          handleClose();
          window.open(PROFILE.cvFiles.en, '_blank', 'noopener,noreferrer');
        }
      },
      {
        id: 'act-email',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: locale === 'es' ? 'Copiar correo (ferchoesty@gmail.com)' : 'Copy email (ferchoesty@gmail.com)',
        hint: 'clipboard',
        icon: 'action',
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          handleClose();
        }
      },
      {
        id: 'act-theme',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label:
          theme === 'dark'
            ? locale === 'es'
              ? 'Cambiar a modo claro'
              : 'Switch to light mode'
            : locale === 'es'
              ? 'Cambiar a modo oscuro'
              : 'Switch to dark mode',
        hint: theme === 'dark' ? 'dark -> light' : 'light -> dark',
        icon: 'action',
        run: () => {
          onToggleTheme();
          handleClose();
        }
      },
      {
        id: 'act-locale',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: locale === 'es' ? 'Cambiar idioma a Inglés (EN)' : 'Switch language to Spanish (ES)',
        hint: locale === 'es' ? 'ES -> EN' : 'EN -> ES',
        icon: 'action',
        run: () => {
          onToggleLocale();
          handleClose();
        }
      },
      {
        id: 'act-github',
        group: locale === 'es' ? 'Acciones rápidas' : 'Quick actions',
        label: 'GitHub (@ferchoesty-max)',
        hint: 'github.com/ferchoesty-max',
        icon: 'github',
        run: () => {
          handleClose();
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        }
      },
      ...projectItems
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, onSelectProject, onToggleLocale, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter') {
        const chosen = filtered[selectedIndex];
        if (chosen) {
          e.preventDefault();
          chosen.run();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered, open, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'es' ? 'Paleta de comandos' : 'Command palette'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-bg/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface text-ink shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder={
                  locale === 'es'
                    ? 'Buscar proyectos, CV PDF, correo, secciones...'
                    : 'Search projects, Resume PDF, email, sections...'
                }
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label={locale === 'es' ? 'Cerrar buscador' : 'Close command palette'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  {locale === 'es' ? 'Sin coincidencias.' : 'No matching commands.'}
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            active ? 'bg-accent/10 text-ink' : 'text-muted hover:bg-surface-2'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {item.icon === 'pdf' && <TechIcon name="PDF" size={18} />}
                            {item.icon === 'github' && <TechIcon name="GitHub" size={18} />}
                            {item.icon === 'section' && <Hash className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
                            {item.icon === 'project' && <FileText className="h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />}
                            {item.icon === 'action' && (
                              item.id === 'act-email' ? (
                                <Copy className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                              ) : item.id === 'act-locale' ? (
                                <Languages className="h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />
                              ) : item.id === 'act-theme' ? (
                                theme === 'dark' ? (
                                  <Sun className="h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />
                                ) : (
                                  <Moon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                )
                              ) : (
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-2" aria-hidden="true" />
                              )
                            )}
                            <div className="min-w-0">
                              <div className="truncate font-medium">{item.label}</div>
                              <div className="font-mono-tech truncate text-[11px] text-muted">
                                {item.group} · {item.hint}
                              </div>
                            </div>
                          </div>
                          {active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-muted">
              <span>↑↓ {locale === 'es' ? 'navegar' : 'navigate'} · ↵ {locale === 'es' ? 'ejecutar' : 'select'}</span>
              <span>ESC {locale === 'es' ? 'cerrar' : 'close'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
