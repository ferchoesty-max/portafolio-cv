import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Globe2 } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import { TechIcon } from './TechIcon';
import type { Locale } from '../types/portfolio';

interface SkillsSectionProps {
  locale: Locale;
}

type SkillCategoryFilter = 'all' | 'languages' | 'backend-cloud' | 'frontend' | 'devops-testing';

function countProjectsUsing(skillName: string): number {
  const normalized = skillName.toLowerCase().split(' ')[0] ?? skillName.toLowerCase();
  return PROJECTS.filter((project) =>
    project.stack.some((item) => {
      const target = item.toLowerCase();
      return target.includes(normalized) || normalized.includes(target.split(' ')[0] ?? target);
    })
  ).length;
}

export function SkillsSection({ locale }: SkillsSectionProps) {
  const [category, setCategory] = useState<SkillCategoryFilter>('all');

  const visibleItems = useMemo(() => {
    const groups =
      category === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === category);

    return groups.flatMap((group) =>
      group.items.map((item) => ({
        name: item,
        groupLabel: group.label[locale],
        projectCount: countProjectsUsing(item)
      }))
    );
  }, [category, locale]);

  return (
    <section id="stack" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <div>
            <p className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400">
              {UI_COPY.skills.eyebrow[locale]}
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              {UI_COPY.skills.heading[locale]}
            </h2>
          </div>

          <div
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--border)] bg-white p-1.5 shadow-2xs dark:bg-[#111520]"
            role="group"
            aria-label={UI_COPY.skills.eyebrow[locale]}
          >
            <button
              type="button"
              onClick={() => setCategory('all')}
              aria-pressed={category === 'all'}
              className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset ${
                category === 'all'
                  ? 'text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {category === 'all' && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#0b0d12] dark:bg-blue-600"
                />
              )}
              <span className="relative z-10">{locale === 'es' ? 'Todo' : 'All'}</span>
            </button>
            {SKILL_GROUPS.map((group) => {
              const selected = category === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setCategory(group.id as SkillCategoryFilter)}
                  aria-pressed={selected}
                  className={`relative min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset ${
                    selected
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#0b0d12] dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{group.label[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visibleItems.map((skill) => {
            const isAws = skill.name.toLowerCase() === 'aws';
            return (
              <div
                key={`${skill.groupLabel}-${skill.name}`}
                className="tactile-press flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xs hover:border-blue-300 hover:shadow-sm dark:bg-[#111520] dark:hover:border-blue-500/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200/80 bg-[var(--bg)] p-2 dark:border-slate-700/80 ${
                      isAws ? 'dark:bg-slate-100' : 'dark:bg-[#161b28]'
                    }`}
                  >
                    <TechIcon name={skill.name} size={22} />
                  </span>
                  {skill.projectCount > 0 && (
                    <span
                      className="font-mono-tech rounded-md bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                      title={
                        locale === 'es'
                          ? `Usado en ${skill.projectCount} proyecto(s)`
                          : `Used in ${skill.projectCount} project(s)`
                      }
                    >
                      {skill.projectCount}x
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <div className="text-xs font-bold text-zinc-950 dark:text-white">{skill.name}</div>
                  <div className="font-mono-tech mt-0.5 truncate text-[10px] text-zinc-500 dark:text-slate-400">
                    {skill.groupLabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-2xs dark:bg-[#111520]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
              <Globe2 className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3>{UI_COPY.skills.languagesTitle[locale]}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {PROFILE.languages.map((lang) => (
                <div
                  key={lang.name.en}
                  className="rounded-xl border border-zinc-200 bg-[var(--bg)] px-4 py-2 text-xs text-zinc-700 dark:border-slate-700/80 dark:bg-[#161b28] dark:text-slate-300"
                >
                  <span className="font-bold text-zinc-950 dark:text-white">{lang.name[locale]}:</span>{' '}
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
