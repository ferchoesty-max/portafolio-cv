import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers, Lock, QrCode } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale, Project, ProjectFilter, ProjectStatus } from '../types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: Project) => void;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  live: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  in_polish:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  repository:
    'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
};

type FeaturedTab = 'arch' | 'security' | 'ci';

const FEATURED_TABS: Record<
  FeaturedTab,
  {
    label: Record<Locale, string>;
    points: Record<Locale, readonly string[]>;
  }
> = {
  arch: {
    label: { es: 'Arquitectura SSE', en: 'SSE Architecture' },
    points: {
      es: [
        'Canal Server-Sent Events (/api/eventos y /api/eventos/mesa/:id) para actualizar mesas en tiempo real sin polling.',
        'Backend Express 5 desacoplado en capas Controller -> Service -> Repository, sirviendo el build SPA en el mismo origen.'
      ],
      en: [
        'Server-Sent Events streams (/api/eventos & /api/eventos/mesa/:id) for live desk updates without client polling.',
        'Layered Express 5 backend (Controller -> Service -> Repository) serving the Vite SPA build from a single service.'
      ]
    }
  },
  security: {
    label: { es: 'Seguridad & RLS', en: 'Security & RLS' },
    points: {
      es: [
        'NIP de 4 dígitos guardado con hash + salt (nip_hash) y límite de intentos en servidor; la columna en claro fue eliminada.',
        'Validación estricta con Zod, cabeceras Helmet CSP, CORS configurable, rate limit por IP y RLS en Supabase.'
      ],
      en: [
        '4-digit session PINs hashed with salt (nip_hash) and server-side attempt throttling; plaintext column dropped.',
        'Zod schema validation, Helmet CSP headers, configurable CORS, IP rate limits, and strict Supabase RLS policies.'
      ]
    }
  },
  ci: {
    label: { es: 'Pruebas & PDF', en: 'Tests & PDF' },
    points: {
      es: [
        '205 pruebas automatizadas con Vitest + Supertest (94.96% de cobertura), ESLint limpio y GitHub Actions CI en verde.',
        'Exportación de bitácoras oficiales a PDF firmadas digitalmente desde /api/sesiones/bitacora.pdf con PDFKit.'
      ],
      en: [
        '205 automated Vitest + Supertest specs (94.96% coverage), clean ESLint, and passing GitHub Actions CI.',
        'Digitally signed official lab logs exported as multi-page PDFs from /api/sesiones/bitacora.pdf via PDFKit.'
      ]
    }
  }
};

function FeaturedLabControlCard({
  project,
  locale,
  onSelectProject
}: {
  project: Project;
  locale: Locale;
  onSelectProject: (project: Project) => void;
}) {
  const [tab, setTab] = useState<FeaturedTab>('arch');

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      className="spotlight-card bg-obsidian-grid w-full min-w-0 overflow-hidden rounded-3xl border border-slate-800 bg-[#0b0d12] p-5 text-slate-100 shadow-lg sm:p-6 lg:col-span-2 lg:p-8 dark:border-slate-700/80 dark:bg-[#0f131d]"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech rounded-md bg-blue-500/15 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-blue-300">
              {UI_COPY.projects.featuredTag[locale]}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES.live}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {UI_COPY.projects.statusLabels.live[locale]}
            </span>
          </div>

          <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-1.5 text-sm font-medium text-blue-400">
            {project.subtitle[locale]}
          </p>

          <p className="mt-2 text-xs font-semibold text-slate-400">
            {UI_COPY.projects.roleLabel[locale]}{' '}
            <span className="font-medium text-slate-200">{project.role[locale]}</span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {project.summary[locale]}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#131720] px-2.5 py-1 text-[11px] font-medium text-slate-200"
              >
                <TechIcon name={tech} size={14} surface="dark" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press group inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <span>{UI_COPY.projects.demoBtn[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            )}

            {project.secondaryDemoUrl && project.secondaryDemoLabel && (
              <a
                href={project.secondaryDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
              >
                <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.secondaryDemoLabel[locale]}</span>
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 text-xs font-semibold text-slate-100 hover:border-slate-500"
              >
                <TechIcon name="GitHub" size={15} surface="dark" />
                <span>{UI_COPY.projects.repoBtn[locale]}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#131720] px-4 text-xs font-semibold text-slate-300 hover:border-slate-500 hover:text-white"
            >
              <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{locale === 'es' ? 'Ver arquitectura' : 'Inspect architecture'}</span>
            </button>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-800 bg-[#131720] p-4 lg:col-span-5">
          <div className="flex flex-wrap gap-1 rounded-xl border border-slate-800 bg-slate-950/70 p-1">
            {(Object.keys(FEATURED_TABS) as FeaturedTab[]).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`relative flex-1 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="featured-spec-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-blue-600"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{FEATURED_TABS[key].label[locale]}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="mt-4 space-y-3"
            >
              {FEATURED_TABS[tab].points[locale].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-4 text-center">
            <div className="rounded-lg bg-slate-900/80 p-2">
              <div className="font-display text-base font-bold text-white">205</div>
              <div className="font-mono-tech text-[10px] text-slate-400">Tests</div>
            </div>
            <div className="rounded-lg bg-slate-900/80 p-2">
              <div className="font-display text-base font-bold text-emerald-400">94.9%</div>
              <div className="font-mono-tech text-[10px] text-slate-400">Coverage</div>
            </div>
            <div className="rounded-lg bg-slate-900/80 p-2">
              <div className="font-display text-base font-bold text-blue-400">SSE</div>
              <div className="font-mono-tech text-[10px] text-slate-400">Live Sync</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({
  project,
  locale,
  onSelectProject
}: {
  project: Project;
  locale: Locale;
  onSelectProject: (project: Project) => void;
}) {
  const statusLabel = UI_COPY.projects.statusLabels[project.status][locale];

  return (
    <article className="tactile-press group flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-white p-5 shadow-2xs hover:border-blue-300 hover:shadow-md sm:p-6 dark:bg-[#111520] dark:hover:border-blue-500/60">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[project.status]}`}
          >
            {statusLabel}
          </span>

          <div className="flex items-center gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                title={tech}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-slate-700/80 dark:bg-[#161b28]"
              >
                <TechIcon name={tech} size={15} />
              </span>
            ))}
          </div>
        </div>

        <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-400">
          {project.subtitle[locale]}
        </p>

        <p className="mt-2 text-xs font-semibold text-zinc-500 dark:text-slate-400">
          {UI_COPY.projects.roleLabel[locale]}{' '}
          <span className="font-medium text-zinc-800 dark:text-slate-200">{project.role[locale]}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
          {project.summary[locale]}
        </p>

        <ul className="mt-4 space-y-2">
          {project.highlights[locale].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-slate-300">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:border-slate-700/80 dark:bg-[#161b28] dark:text-slate-200"
            >
              <TechIcon name={tech} size={13} />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press group inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <span>{UI_COPY.projects.demoBtn[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0b0d12] px-3.5 text-xs font-semibold text-white hover:bg-blue-600 dark:bg-slate-800 dark:hover:bg-blue-600"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'es' ? 'Ver arquitectura' : 'Inspect architecture'}</span>
          </button>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-white px-3.5 text-xs font-semibold text-zinc-800 hover:border-zinc-400 dark:bg-[#161b28] dark:text-slate-100 dark:hover:border-slate-500"
            >
              <TechIcon name="GitHub" size={14} />
              <span>{UI_COPY.projects.repoBtn[locale]}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-600 dark:border-slate-700/80 dark:bg-[#161b28] dark:text-slate-300">
              <Lock className="h-3.5 w-3.5 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
              <span>{UI_COPY.projects.privateRepoNote[locale]}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ locale, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section id="proyectos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400">
              {UI_COPY.projects.eyebrow[locale]}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              {UI_COPY.projects.heading[locale]}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-slate-300">
              {UI_COPY.projects.subheading[locale]}
            </p>
          </div>

          <div
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--border)] bg-white p-1.5 shadow-2xs dark:bg-[#111520]"
            role="group"
            aria-label={UI_COPY.projects.eyebrow[locale]}
          >
            {UI_COPY.projects.filters.map((filter) => {
              const filterId = filter.id;
              const selected = activeFilter === filterId;
              const count =
                filterId === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((project) => project.categories.includes(filterId)).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={selected}
                  className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset ${
                    selected
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#0b0d12] dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{filter.label[locale]}</span>
                  <span
                    aria-hidden="true"
                    className={`font-mono-tech relative z-10 rounded-md px-1.5 py-0.5 text-[10px] ${
                      selected
                        ? 'bg-white/15 text-slate-200'
                        : 'bg-zinc-100 text-zinc-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-600 dark:border-slate-700 dark:bg-[#111520] dark:text-slate-300">
            {UI_COPY.projects.emptyState[locale]}
          </div>
        ) : (
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-10 grid gap-6 lg:grid-cols-2"
          >
            {filteredProjects.map((project) =>
              project.featured ? (
                <FeaturedLabControlCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  onSelectProject={onSelectProject}
                />
              ) : (
                <StandardProjectCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  onSelectProject={onSelectProject}
                />
              )
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
