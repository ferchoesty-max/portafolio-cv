import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

const ICON_TILE = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-2 text-ink';
const BTN_SECONDARY =
  'tactile-press group inline-flex min-h-10 items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-medium text-ink hover:bg-line';
const CARD = 'rounded-[28px] bg-surface ring-1 ring-line/60';

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section id="trayectoria" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={UI_COPY.experience.eyebrow[locale]}
          title={UI_COPY.experience.heading[locale]}
        />

        <Reveal className="mt-12 sm:mt-16">
          <h3 className="text-2xl text-ink">{UI_COPY.experience.workTitle[locale]}</h3>
          <div className={`mt-6 divide-y divide-line/60 ${CARD}`}>
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="min-w-0 p-7 sm:p-9">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h4 className="min-w-0 break-words">
                    <span className="text-lg font-semibold text-ink">{exp.role[locale]}</span>
                    <span className="text-muted"> / {exp.organization[locale]}</span>
                  </h4>
                  <span className="shrink-0 text-sm text-muted">{exp.period[locale]}</span>
                </div>
                <p className="mt-1 text-xs text-muted">{exp.location}</p>
                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                  {exp.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted/50" />
                      <span className="min-w-0">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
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
                className={BTN_SECONDARY}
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
        </Reveal>

        <Reveal className="mt-16 sm:mt-20" delay={0.06}>
          <h3 className="text-2xl text-ink">{UI_COPY.experience.educationTitle[locale]}</h3>
          <div className={`mt-6 p-7 sm:p-9 ${CARD}`}>
            <span className="text-sm text-muted">{PROFILE.education.period[locale]}</span>
            <h4 className="mt-2 text-lg font-semibold text-ink">{PROFILE.education.degree[locale]}</h4>
            <p className="mt-1 text-[15px] text-ink/80">{PROFILE.education.institution[locale]}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{PROFILE.education.coursework[locale]}</p>
          </div>
        </Reveal>

        <Reveal className="mt-16 sm:mt-20" delay={0.12}>
          <h3 className="text-2xl text-ink">{UI_COPY.experience.certsTitle[locale]}</h3>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} className={`min-w-0 p-7 ${CARD}`}>
                <span className={ICON_TILE}>
                  {cert.id === 'aws-cloud' ? (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
                <p className="mt-5 text-base font-semibold text-ink">{cert.title[locale]}</p>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-2 text-sm text-muted">{cert.date[locale]}</p>
                {cert.detail && <p className="mt-2 text-sm text-muted">{cert.detail[locale]}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
