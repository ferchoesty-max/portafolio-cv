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

const EASE = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: EASE }
  };
}

export function Hero({ locale }: HeroProps) {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-10%] left-1/2 h-[480px] w-[880px] max-w-none -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            {...fadeUp(0.06)}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium leading-snug text-ink"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{PROFILE.availability[locale]}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-6 bg-linear-to-b from-ink to-ink/60 bg-clip-text text-5xl text-transparent sm:text-7xl lg:text-8xl"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mx-auto mt-6 max-w-2xl text-xl leading-snug text-muted sm:text-2xl">
            {PROFILE.headline[locale]}
          </motion.p>

          <motion.div
            {...fadeUp(0.22)}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[15px] text-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {PROFILE.location[locale]}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent-2"
            >
              <TechIcon name="GitHub" size={16} />
              <span>github.com/{PROFILE.githubHandle}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent-2"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="break-all">{PROFILE.email}</span>
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.cvFiles[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-2 px-6 text-[15px] font-medium text-ink hover:bg-line"
            >
              <TechIcon name="PDF" size={18} />
              <span>{UI_COPY.hero.downloadCv[locale]}</span>
            </a>
            <a
              href="#proyectos"
              className="tactile-press group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink hover:bg-accent-hover"
            >
              <span>{UI_COPY.hero.viewProjects[locale]}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div {...fadeUp(0.34)} className="relative mx-auto mt-20 max-w-5xl px-4 text-center sm:px-6">
        <p className="text-sm text-muted">
          {locale === 'es' ? 'Herramientas principales' : 'Core engineering stack'}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {HERO_LOGOS.map((tech) => (
            <div key={tech} title={tech} className="inline-flex items-center gap-2">
              <TechIcon name={tech} size={20} />
              <span className="text-sm text-muted">{tech}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.4)} className="relative mx-auto mt-16 max-w-3xl px-4 sm:px-6">
        <LiveArchitectureCard locale={locale} />
      </motion.div>
    </section>
  );
}
