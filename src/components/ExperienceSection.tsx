import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import type { Locale } from '../types/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  return (
    <section id="trayectoria" className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700">
            {UI_COPY.experience.eyebrow[locale]}
          </p>
          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {UI_COPY.experience.heading[locale]}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Briefcase className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3>{UI_COPY.experience.workTitle[locale]}</h3>
            </div>

            <div className="space-y-5">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-slate-950">
                        {exp.role[locale]}
                      </h4>
                      <p className="text-sm font-medium text-blue-700">
                        {exp.organization[locale]}
                      </p>
                    </div>
                    <span className="font-mono-tech rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                      {exp.period[locale]}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500">{exp.location}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                    {exp.bullets[locale].map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <GraduationCap className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <h3>{UI_COPY.experience.educationTitle[locale]}</h3>
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <span className="font-mono-tech inline-block rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  {PROFILE.education.period[locale]}
                </span>
                <h4 className="font-display mt-3 text-lg font-bold text-slate-950">
                  {PROFILE.education.degree[locale]}
                </h4>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {PROFILE.education.institution[locale]}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {PROFILE.education.coursework[locale]}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Award className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <h3>{UI_COPY.experience.certsTitle[locale]}</h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/60">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {cert.title[locale]}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {cert.issuer}
                          {cert.detail ? ` · ${cert.detail[locale]}` : ''}
                        </p>
                      </div>
                      <span className="font-mono-tech shrink-0 text-xs font-medium text-slate-500">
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
