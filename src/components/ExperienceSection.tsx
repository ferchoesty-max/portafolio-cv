import { ArrowUpRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section id="trayectoria" className="border-y border-[var(--border)] bg-white py-16 sm:py-20 dark:bg-[#0d111a]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400">
            {UI_COPY.experience.eyebrow[locale]}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {UI_COPY.experience.heading[locale]}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
              <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3>{UI_COPY.experience.workTitle[locale]}</h3>
            </div>

            <div className="space-y-5">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-6 transition-colors hover:border-zinc-300 dark:bg-[#111520] dark:hover:border-slate-600"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                        {exp.role[locale]}
                      </h4>
                      <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
                        {exp.organization[locale]}
                      </p>
                    </div>
                    <span className="font-mono-tech rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-slate-700 dark:bg-[#161b28] dark:text-slate-200">
                      {exp.period[locale]}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-zinc-500 dark:text-slate-400">{exp.location}</p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-slate-300">
                    {exp.bullets[locale].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <a
                href={PROFILE.cvFiles.es}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 hover:border-blue-300 hover:bg-white hover:shadow-xs dark:bg-[#111520] dark:hover:border-blue-500/60 dark:hover:bg-[#161b28]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 dark:border-slate-700 dark:bg-[#161b28]">
                    <TechIcon name="PDF" size={24} />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-zinc-950 dark:text-white">
                      {locale === 'es' ? 'Currículum (ES)' : 'Resume (Spanish)'}
                    </div>
                    <div className="font-mono-tech text-[11px] text-zinc-500 dark:text-slate-400">
                      1 pág · ATS · LaTeX
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvFiles.en}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-press group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 hover:border-blue-300 hover:bg-white hover:shadow-xs dark:bg-[#111520] dark:hover:border-blue-500/60 dark:hover:bg-[#161b28]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 dark:border-slate-700 dark:bg-[#161b28]">
                    <TechIcon name="PDF" size={24} />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-zinc-950 dark:text-white">
                      {locale === 'es' ? 'Currículum (EN)' : 'Resume (English)'}
                    </div>
                    <div className="font-mono-tech text-[11px] text-zinc-500 dark:text-slate-400">
                      1 page · ATS · LaTeX
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <h3>{UI_COPY.experience.educationTitle[locale]}</h3>
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-6 dark:bg-[#111520]">
                <span className="font-mono-tech inline-block rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
                  {PROFILE.education.period[locale]}
                </span>
                <h4 className="font-display mt-3 text-lg font-bold text-zinc-950 dark:text-white">
                  {PROFILE.education.degree[locale]}
                </h4>
                <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-slate-200">
                  {PROFILE.education.institution[locale]}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                  {PROFILE.education.coursework[locale]}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
                <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <h3>{UI_COPY.experience.certsTitle[locale]}</h3>
              </div>

              <ul className="mt-4 divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 dark:bg-[#111520]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        {cert.id === 'aws-cloud' && (
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-100">
                            <TechIcon name="AWS" size={14} />
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                            {cert.title[locale]}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-600 dark:text-slate-300">
                            {cert.issuer}
                            {cert.detail ? ` · ${cert.detail[locale]}` : ''}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tech shrink-0 text-xs font-medium text-zinc-500 dark:text-slate-400">
                        {cert.date[locale]}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
