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
const RINGS = Array.from({ length: 18 }, (_, i) => i);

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
      <svg
        aria-hidden="true"
        viewBox="0 0 1400 900"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[1400px] max-w-none -translate-x-1/2 -translate-y-1/2 text-line-strong opacity-40"
      >
        {RINGS.map((i) => (
          <ellipse
            key={i}
            cx="700"
            cy="450"
            rx={120 + i * 36}
            ry={60 + i * 22}
            transform={`rotate(${-18 + i * 1.6} 700 450)`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg)_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...fadeUp(0)} className="flex justify-center">
            <span className="font-display inline-flex h-[104px] w-[104px] items-center justify-center rounded-full border border-line-strong bg-surface text-3xl text-ink ring-1 ring-accent/40 ring-offset-4 ring-offset-bg">
              {PROFILE.initials}
            </span>
          </motion.div>

          <motion.div
            {...fadeUp(0.06)}
            className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium leading-snug text-ink"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{PROFILE.availability[locale]}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-display mt-5 text-4xl font-bold tracking-tight text-ink sm:text-6xl"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-4 text-lg text-muted sm:text-xl">
            {PROFILE.headline[locale]}
          </motion.p>

          <motion.div
            {...fadeUp(0.22)}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {PROFILE.location[locale]}
            </span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
            >
              <TechIcon name="GitHub" size={16} />
              <span>github.com/{PROFILE.githubHandle}</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="break-all">{PROFILE.email}</span>
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.cvFiles[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink hover:border-accent"
            >
              <TechIcon name="PDF" size={18} />
              <span>{UI_COPY.hero.downloadCv[locale]}</span>
            </a>
            <a
              href="#proyectos"
              className="tactile-press group inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-ink hover:bg-accent-hover"
            >
              <span>{UI_COPY.hero.viewProjects[locale]}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div {...fadeUp(0.34)} className="relative mt-16">
        <p className="font-mono-tech absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-bg px-4 py-1 text-[11px] font-semibold tracking-wider whitespace-nowrap text-muted uppercase">
          {locale === 'es' ? 'Herramientas principales' : 'Core engineering stack'}
        </p>
        <div className="border-y border-line bg-surface/60 px-4 py-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {HERO_LOGOS.map((tech) => (
              <div key={tech} title={tech} className="inline-flex items-center gap-2">
                <TechIcon name={tech} size={20} />
                <span className="text-sm font-medium text-ink">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div {...fadeUp(0.4)} className="relative mx-auto mt-12 max-w-3xl px-4 sm:px-6">
        <LiveArchitectureCard locale={locale} />
      </motion.div>
    </section>
  );
}
