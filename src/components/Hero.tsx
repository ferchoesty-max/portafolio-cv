import { motion } from 'motion/react';
import { ArrowDownRight, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { LiveArchitectureCard } from './LiveArchitectureCard';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface HeroProps {
  locale: Locale;
}

const HERO_LOGOS = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Supabase',
  'Docker',
  'Arch Linux'
] as const;

export function Hero({ locale }: HeroProps) {
  return (
    <section id="inicio" className="bg-editorial-dots border-b border-[var(--border)] py-12 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold leading-snug text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
            <span>{PROFILE.availability[locale]}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-5 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.08] dark:text-white"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-lg font-semibold text-zinc-800 sm:text-xl dark:text-slate-200"
          >
            {PROFILE.headline[locale]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-slate-300"
          >
            {PROFILE.summary[locale]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-600 dark:text-slate-300"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
              {PROFILE.location[locale]}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-800 transition-colors hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
            >
              <TechIcon name="GitHub" size={16} />
              <span>github.com/{PROFILE.githubHandle}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-zinc-800 transition-colors hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4 text-zinc-500 dark:text-slate-400" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href="#proyectos"
              className="tactile-press group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <span>{UI_COPY.hero.viewProjects[locale]}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.cvFiles[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-white px-5 text-sm font-semibold text-zinc-900 shadow-xs hover:border-zinc-400 dark:bg-[#111520] dark:text-slate-100 dark:hover:border-slate-500"
            >
              <TechIcon name="PDF" size={18} />
              <span>{UI_COPY.hero.downloadCv[locale]}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border-t border-[var(--border)] pt-5"
          >
            <p className="font-mono-tech mb-3 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-slate-400">
              {locale === 'es' ? 'Herramientas principales' : 'Core engineering stack'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {HERO_LOGOS.map((tech) => (
                <div
                  key={tech}
                  title={tech}
                  className="tactile-press inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-white px-3 shadow-2xs hover:border-blue-300 dark:bg-[#111520] dark:hover:border-blue-500/60"
                >
                  <TechIcon name={tech} size={18} />
                  <span className="text-xs font-medium text-zinc-800 dark:text-slate-200">{tech}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, scale: 0.98, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
          <LiveArchitectureCard locale={locale} />
        </motion.aside>
      </div>
    </section>
  );
}
