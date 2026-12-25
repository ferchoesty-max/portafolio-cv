import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Layers, Lock, QrCode } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import type { Locale, Project, ProjectFilter } from '../types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
  onSelectProject: (project: Project) => void;
}

const BTN = 'tactile-press inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium';
const BTN_SECONDARY = `${BTN} bg-surface-2 text-ink hover:bg-line`;
const LINK = 'group inline-flex min-h-10 items-center gap-1 text-[15px] font-medium text-accent-2 hover:underline';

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
  const primaryDemoText = project.demoLabel?.[locale] ?? UI_COPY.projects.demoBtn[locale];
  const isLive = project.status === 'live';

  return (
    <article className="flex h-full min-w-0 flex-col justify-between rounded-[28px] bg-surface p-7 ring-1 ring-line/60 transition duration-300 ease-out motion-safe:hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)] sm:p-9">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span aria-hidden="true" className="font-mono-tech text-xs text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`inline-flex items-center gap-2 text-sm font-medium ${isLive ? 'text-accent' : 'text-muted'}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-accent' : 'bg-muted/60'}`}
            />
            {statusLabel}
          </span>
        </div>

        <h3 className="mt-6 text-2xl text-ink sm:text-3xl">{project.title}</h3>

        <p className="mt-2 text-base text-ink">{project.subtitle[locale]}</p>

        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {UI_COPY.projects.roleLabel[locale]}{' '}
          <span className="text-ink">{project.role[locale]}</span>
        </p>

        <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary[locale]}</p>
      </div>

      <div className="mt-7">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink"
            >
              <TechIcon name={tech} size={13} />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
              <span>{primaryDemoText}</span>
              <ChevronRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          )}

          {project.secondaryDemoUrl && project.secondaryDemoLabel && (
            <a href={project.secondaryDemoUrl} target="_blank" rel="noopener noreferrer" className={BTN_SECONDARY}>
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>{project.secondaryDemoLabel[locale]}</span>
            </a>
          )}

          <button type="button" onClick={() => onSelectProject(project)} className={BTN_SECONDARY}>
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>{locale === 'es' ? 'Ver arquitectura' : 'Inspect architecture'}</span>
          </button>

          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={BTN_SECONDARY}>
              <TechIcon name="GitHub" size={14} />
              <span>{UI_COPY.projects.repoBtn[locale]}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted">
              <Lock className="h-4 w-4" aria-hidden="true" />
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
    <section id="proyectos" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={UI_COPY.projects.eyebrow[locale]}
          title={UI_COPY.projects.heading[locale]}
          subtitle={UI_COPY.projects.subheading[locale]}
        />

        <Reveal className="mt-12 sm:mt-16">
          <div
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center overflow-x-auto rounded-full bg-surface-2 p-1"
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
                  className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${
                    selected ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{filter.label[locale]}</span>
                  <span aria-hidden="true" className="text-xs opacity-60">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-[28px] bg-surface p-10 text-center text-sm text-muted ring-1 ring-line/60">
            {UI_COPY.projects.emptyState[locale]}
          </div>
        ) : (
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-8 grid gap-5 md:grid-cols-2"
          >
            {filteredProjects.map((project, i) => (
              <Reveal key={project.id} delay={Math.min(i * 0.05, 0.3)} className="min-w-0">
                <ProjectCard
                  project={project}
                  locale={locale}
                  index={PROJECTS.indexOf(project)}
                  onSelectProject={onSelectProject}
                />
              </Reveal>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
