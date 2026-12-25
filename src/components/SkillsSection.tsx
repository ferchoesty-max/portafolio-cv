import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Globe2 } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/copy';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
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

const ICON_TILE =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-ink';
const FILTER_BTN =
  'inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors';
const EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection({ locale }: SkillsSectionProps) {
  const [category, setCategory] = useState<SkillCategoryFilter>('all');

  const visibleGroups = useMemo(
    () => (category === 'all' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.id === category)),
    [category]
  );

  const filters: { id: SkillCategoryFilter; label: string }[] = [
    { id: 'all', label: locale === 'es' ? 'Todo' : 'All' },
    ...SKILL_GROUPS.map((g) => ({ id: g.id as SkillCategoryFilter, label: g.label[locale] }))
  ];

  return (
    <section id="stack" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={UI_COPY.skills.eyebrow[locale]} title={UI_COPY.skills.heading[locale]} />

        <Reveal className="mt-12 sm:mt-16">
          <div
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center overflow-x-auto rounded-full bg-surface-2 p-1"
            role="group"
            aria-label={UI_COPY.skills.eyebrow[locale]}
          >
            {filters.map((filter) => {
              const selected = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setCategory(filter.id)}
                  aria-pressed={selected}
                  className={`${FILTER_BTN} ${selected ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}
                >
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          key={category}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          {visibleGroups.map((group) => (
            <div key={group.id} className="min-w-0 rounded-[28px] bg-surface p-7 ring-1 ring-line/60 transition duration-300 ease-out motion-safe:hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.45)] sm:p-9">
              <div className="flex items-center gap-4">
                <span className={ICON_TILE}>
                  <TechIcon name={group.items[0] ?? group.label.en} size={24} />
                </span>
                <h3 className="text-xl text-ink">{group.label[locale]}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const count = countProjectsUsing(item);
                  const usedText =
                    count > 0
                      ? locale === 'es'
                        ? `Usado en ${count} proyecto(s)`
                        : `Used in ${count} project(s)`
                      : '';
                  return (
                    <li
                      key={item}
                      title={usedText || undefined}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink"
                    >
                      <TechIcon name={item} size={14} />
                      <span>{item}</span>
                      {count > 0 && (
                        <>
                          <span
                            className="font-mono-tech text-[10px] text-muted"
                            aria-hidden="true"
                          >
                            {count}x
                          </span>
                          <span className="sr-only">{usedText}</span>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-5 rounded-[28px] bg-surface p-7 ring-1 ring-line/60 sm:p-9"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className={ICON_TILE}>
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl text-ink">{UI_COPY.skills.languagesTitle[locale]}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {PROFILE.languages.map((lang) => (
                <li
                  key={lang.name.en}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-xs"
                >
                  <span className="font-semibold text-ink">{lang.name[locale]}:</span>
                  <span className="text-muted">{lang.level[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
