import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

const ICON_TILE =
  'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-linear-to-b from-surface-2 to-bg text-accent';
const BTN_GHOST =
  'tactile-press group inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent';
const FADE = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
};

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const certCount = CERTIFICATIONS.length;
  const lgFill = (3 - (certCount % 3)) % 3;
  const smFill = (2 - (certCount % 2)) % 2;
  const fillerCount = Math.max(lgFill, smFill);

  return (
    <section id="trayectoria" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={UI_COPY.experience.eyebrow[locale]}
          title={UI_COPY.experience.heading[locale]}
        />

        <motion.div {...FADE} className="mt-12">
          <h3 className="font-display text-2xl text-ink">{UI_COPY.experience.workTitle[locale]}</h3>
          <div className="mt-5 divide-y divide-line rounded-2xl border border-line">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="min-w-0 p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h4 className="min-w-0 break-words">
                    <span className="font-semibold text-ink">{exp.role[locale]}</span>
                    <span className="text-muted"> / {exp.organization[locale]}</span>
                  </h4>
                  <span className="font-mono-tech shrink-0 text-[11px] tracking-wider text-muted uppercase">
                    {exp.period[locale]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{exp.location}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {exp.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {(
              [
                ['es', locale === 'es' ? 'Currículum (ES)' : 'Resume (Spanish)'],
                ['en', locale === 'es' ? 'Currículum (EN)' : 'Resume (English)']
              ] as const
            ).map(([lang, label]) => (
              <a
                key={lang}
                href={PROFILE.cvFiles[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className={BTN_GHOST}
              >
                <TechIcon name="PDF" size={16} />
                <span>{label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div {...FADE} className="mt-14">
          <h3 className="font-display text-2xl text-ink">{UI_COPY.experience.educationTitle[locale]}</h3>
          <div className="mt-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <span className="font-mono-tech text-[11px] tracking-wider text-muted uppercase">
              {PROFILE.education.period[locale]}
            </span>
            <h4 className="font-display mt-2 text-lg font-semibold text-ink">
              {PROFILE.education.degree[locale]}
            </h4>
            <p className="mt-1 text-sm text-ink/80">{PROFILE.education.institution[locale]}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{PROFILE.education.coursework[locale]}</p>
          </div>
        </motion.div>

        <motion.div {...FADE} className="mt-14">
          <h3 className="font-display text-2xl text-ink">{UI_COPY.experience.certsTitle[locale]}</h3>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} className="min-w-0 bg-bg p-6 transition-colors hover:bg-surface">
                <span className={ICON_TILE}>
                  {cert.id === 'aws-cloud' ? (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <p className="mt-4 text-sm font-semibold text-ink">{cert.title[locale]}</p>
                <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                <p className="font-mono-tech mt-2 text-[11px] tracking-wider text-muted uppercase">
                  {cert.date[locale]}
                </p>
                {cert.detail && <p className="mt-2 text-xs text-muted">{cert.detail[locale]}</p>}
              </li>
            ))}
            {Array.from({ length: fillerCount }, (_, i) => (
              <li
                key={`cert-filler-${i}`}
                aria-hidden="true"
                className={`hidden bg-bg ${i < smFill ? 'sm:block' : 'sm:hidden'} ${i < lgFill ? 'lg:block' : 'lg:hidden'}`}
              />
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
