import { Globe2 } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { UI_COPY } from '../data/copy';
import type { Locale } from '../types/portfolio';

interface SkillsSectionProps {
  locale: Locale;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  return (
    <section id="stack" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700">
            {UI_COPY.skills.eyebrow[locale]}
          </p>
          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {UI_COPY.skills.heading[locale]}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="font-display text-sm font-bold tracking-tight text-slate-950">
                {group.label[locale]}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono-tech rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Globe2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <h3>{UI_COPY.skills.languagesTitle[locale]}</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              {PROFILE.languages.map((lang) => (
                <div
                  key={lang.name.en}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-700"
                >
                  <span className="font-semibold text-slate-950">{lang.name[locale]}:</span>{' '}
                  <span>{lang.level[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
