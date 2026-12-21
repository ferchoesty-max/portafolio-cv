import { useState } from 'react';
import { motion } from 'motion/react';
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
  live: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300',
  in_polish:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  repository:
    'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
};

function ProjectCard({
  project,
  locale,
  onSelectProject
}: {
  project: Project;
  locale: Locale;
  onSelectProject: (project: Project) => void;
}) {
  const statusLabel = UI_COPY.projects.statusLabels[project.status][locale];
  const primaryDemoText = project.demoLabel?.[locale] ?? UI_COPY.projects.demoBtn[locale];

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
              <span>{primaryDemoText}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          )}

          {project.secondaryDemoUrl && project.secondaryDemoLabel && (
            <a
              href={project.secondaryDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.secondaryDemoLabel[locale]}</span>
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
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                onSelectProject={onSelectProject}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
