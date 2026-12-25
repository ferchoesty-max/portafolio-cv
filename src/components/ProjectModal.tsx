import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Lock, QrCode, X } from 'lucide-react';
import { UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale, Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-surface p-7 text-ink shadow-2xl ring-1 ring-line/60 sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {UI_COPY.projects.statusLabels[project.status][locale]}
                </span>
                <h3 id="project-modal-title" className="mt-2.5 text-2xl text-ink sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-base text-ink">
                  {project.subtitle[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={locale === 'es' ? 'Cerrar detalle del proyecto' : 'Close project details'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-2 text-muted transition-colors hover:bg-line hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 space-y-7">
              <div className="rounded-2xl bg-surface-2 p-5">
                <p className="text-sm text-muted">
                  {UI_COPY.projects.roleLabel[locale]}
                </p>
                <p className="mt-1 text-[15px] font-medium text-ink">{project.role[locale]}</p>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {project.summary[locale]}
                </p>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-semibold text-ink">
                  {locale === 'es' ? 'Aspectos clave de ingeniería' : 'Key engineering highlights'}
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-semibold text-ink">
                  {locale === 'es' ? 'Flujo y stack del sistema' : 'System stack & tools'}
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {project.stack.map((tech, idx) => (
                    <div key={tech} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink">
                        <TechIcon name={tech} size={16} />
                        <span>{tech}</span>
                      </span>
                      {idx < project.stack.length - 1 && idx < 3 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-muted sm:inline" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink hover:bg-accent-hover"
                >
                  <span>{project.demoLabel?.[locale] ?? UI_COPY.projects.demoBtn[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.secondaryDemoUrl && project.secondaryDemoLabel && (
                <a
                  href={project.secondaryDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-2 px-6 text-[15px] font-medium text-ink hover:bg-line"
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
                  className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-2 px-6 text-[15px] font-medium text-ink hover:bg-line"
                >
                  <TechIcon name="GitHub" size={16} />
                  <span>{UI_COPY.projects.repoBtn[locale]}</span>
                </a>
              ) : (
                <span className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_COPY.projects.privateRepoNote[locale]}</span>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
