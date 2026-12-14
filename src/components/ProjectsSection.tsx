import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Lock, QrCode } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import type { Locale, Project, ProjectFilter, ProjectStatus } from '../types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  live: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  in_polish: 'border-amber-200 bg-amber-50 text-amber-800',
  repository: 'border-slate-200 bg-slate-100 text-slate-700'
};

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const isFeatured = Boolean(project.featured);
  const statusLabel = UI_COPY.projects.statusLabels[project.status][locale];

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        isFeatured
          ? 'border-blue-200 shadow-sm lg:col-span-2 lg:p-8'
          : 'border-slate-200'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isFeatured && (
              <span className="font-mono-tech rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-blue-700">
                {UI_COPY.projects.featuredTag[locale]}
              </span>
            )}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[project.status]}`}
            >
              {project.status === 'live' && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              )}
              {statusLabel}
            </span>
          </div>
        </div>

        <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-1 text-sm font-medium text-blue-700">
          {project.subtitle[locale]}
        </p>

        <p className="mt-2 text-xs font-semibold text-slate-600">
          {UI_COPY.projects.roleLabel[locale]}{' '}
          <span className="font-medium text-slate-800">{project.role[locale]}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {project.summary[locale]}
        </p>

        <ul className={`mt-4 space-y-2 ${isFeatured ? 'grid gap-x-6 gap-y-2 sm:grid-cols-2 sm:space-y-0' : ''}`}>
          {project.highlights[locale].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700"
            >
              <span>{UI_COPY.projects.demoBtn[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.secondaryDemoUrl && project.secondaryDemoLabel && (
            <a
              href={project.secondaryDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 text-xs font-semibold text-blue-800 transition-colors duration-150 hover:bg-blue-100"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.secondaryDemoLabel[locale]}</span>
            </a>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_COPY.projects.repoBtn[locale]}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-600">
              <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>{UI_COPY.projects.privateRepoNote[locale]}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section id="proyectos" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700">
              {UI_COPY.projects.eyebrow[locale]}
            </p>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              {UI_COPY.projects.heading[locale]}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {UI_COPY.projects.subheading[locale]}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={UI_COPY.projects.eyebrow[locale]}
          >
            {UI_COPY.projects.filters.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={selected}
                  className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors duration-150 ${
                    selected
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {filter.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
            {UI_COPY.projects.emptyState[locale]}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
