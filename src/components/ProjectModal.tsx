import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Lock, QrCode, X } from 'lucide-react';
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b0d12] p-6 text-slate-100 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                  {UI_COPY.projects.statusLabels[project.status][locale]}
                </span>
                <h3 id="project-modal-title" className="font-display mt-2.5 text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-400">
                  {project.subtitle[locale]}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={locale === 'es' ? 'Cerrar detalle del proyecto' : 'Close project details'}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="rounded-xl border border-slate-800 bg-[#131720] p-4">
                <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  {UI_COPY.projects.roleLabel[locale]}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{project.role[locale]}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.summary[locale]}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {locale === 'es' ? 'Aspectos clave de ingeniería' : 'Key engineering highlights'}
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {locale === 'es' ? 'Flujo y stack del sistema' : 'System stack & tools'}
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {project.stack.map((tech, idx) => (
                    <div key={tech} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#131720] px-3 py-1.5 text-xs font-medium text-slate-100">
                        <TechIcon name={tech} size={16} surface="dark" />
                        <span>{tech}</span>
                      </span>
                      {idx < project.stack.length - 1 && idx < 3 && (
                        <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 sm:inline" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-500"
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
                  className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 text-xs font-semibold text-blue-300 hover:bg-blue-500/20"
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
                  className="tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 text-xs font-semibold text-slate-100 hover:border-slate-500"
                >
                  <TechIcon name="GitHub" size={16} surface="dark" />
                  <span>{UI_COPY.projects.repoBtn[locale]}</span>
                </a>
              ) : (
                <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 text-xs text-slate-400">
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
