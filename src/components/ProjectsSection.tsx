import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Layers, Lock, QrCode } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import type { Locale, Project, ProjectFilter, ProjectStatus } from '../types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: Project) => void;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  live: 'border-accent/40 bg-accent/10 text-accent',
  in_polish: 'border-accent-2/40 bg-accent-2/10 text-ink',
  repository: 'border-line-strong bg-surface-2 text-muted'
};

const BTN = 'tactile-press inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-3.5 text-xs font-semibold';
const BTN_PRIMARY = `${BTN} group bg-accent text-accent-ink hover:bg-accent-hover`;
const BTN_GHOST = `${BTN} border border-line-strong bg-surface text-ink hover:border-accent`;

function ProjectCard({
  project,
  locale,
  index,
  onSelectProject
}: {
  project: Project;
  index: number;
  locale: Locale;
  onSelectProject: (project: Project) => void;
}) {
  const statusLabel = UI_COPY.projects.statusLabels[project.status][locale];
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };
  const primaryDemoText = project.demoLabel?.[locale] ?? UI_COPY.projects.demoBtn[locale];

  return (
    <article
      onMouseMove={handleMouseMove}
      className="spotlight-card flex min-w-0 flex-col justify-between bg-bg p-6 transition-colors hover:bg-surface sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${STATUS_STYLES[project.status]}`}
          >
            {statusLabel}
          </span>

          <div className="flex items-center gap-1.5">
            <span aria-hidden="true" className="font-mono-tech mr-1.5 text-xs text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                title={tech}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface-2 p-1"
              >
                <TechIcon name={tech} size={15} />
              </span>
            ))}
          </div>
        </div>

        <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-ink">{project.title}</h3>

        <p className="mt-1 text-sm font-medium text-ink/80">{project.subtitle[locale]}</p>

        <p className="mt-2 text-xs font-semibold text-muted">
          {UI_COPY.projects.roleLabel[locale]}{' '}
          <span className="font-medium text-ink">{project.role[locale]}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary[locale]}</p>

        <ul className="mt-4 space-y-2">
          {project.highlights[locale].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink/80">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink"
            >
              <TechIcon name={tech} size={13} />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              <span>{primaryDemoText}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          )}

          {project.secondaryDemoUrl && project.secondaryDemoLabel && (
            <a href={project.secondaryDemoUrl} target="_blank" rel="noopener noreferrer" className={BTN_GHOST}>
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.secondaryDemoLabel[locale]}</span>
            </a>
          )}

          <button type="button" onClick={() => onSelectProject(project)} className={BTN_GHOST}>
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'es' ? 'Ver arquitectura' : 'Inspect architecture'}</span>
          </button>

          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={BTN_GHOST}>
              <TechIcon name="GitHub" size={14} />
              <span>{UI_COPY.projects.repoBtn[locale]}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 text-xs font-medium text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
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
    <section id="proyectos" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={UI_COPY.projects.eyebrow[locale]}
          title={UI_COPY.projects.heading[locale]}
          subtitle={UI_COPY.projects.subheading[locale]}
        />

        <div className="mt-10 flex justify-center">
          <div
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-1.5"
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
                  className={`relative inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                    selected ? 'text-accent-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[10px] bg-accent"
                    />
                  )}
                  <span className="relative z-10">{filter.label[locale]}</span>
                  <span
                    aria-hidden="true"
                    className={`font-mono-tech relative z-10 rounded-md px-1.5 py-0.5 text-[10px] ${
                      selected ? 'bg-accent-ink/15 text-accent-ink' : 'bg-surface-2 text-muted'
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
          <div className="mt-10 rounded-2xl border border-dashed border-line-strong bg-surface p-10 text-center text-sm text-muted">
            {UI_COPY.projects.emptyState[locale]}
          </div>
        ) : (
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                index={PROJECTS.indexOf(project)}
                onSelectProject={onSelectProject}
              />
            ))}
            {filteredProjects.length % 2 === 1 && (
              <div aria-hidden="true" className="hidden bg-bg lg:block" />
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
