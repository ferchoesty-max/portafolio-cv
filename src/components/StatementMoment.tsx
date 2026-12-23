import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { PROFILE } from '../data/profile';
import { UI_COPY } from '../data/copy';
import { SectionHeading } from './SectionHeading';
import type { Locale } from '../types/portfolio';

interface StatementMomentProps {
  locale: Locale;
}

const STATEMENTS: Record<Locale, readonly string[]> = {
  es: 'Código limpio, validación estricta y sistemas reales probados antes de llegar a producción.'.split(' '),
  en: 'Clean code, strict schema validation, and real systems tested before reaching production.'.split(' ')
};

function HighlightWord({
  word,
  progress,
  range
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function StatementMoment({ locale }: StatementMomentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45']
  });

  const words = STATEMENTS[locale];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="sobre-mi"
      aria-label={UI_COPY.about.heading[locale]}
      className="border-t border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={UI_COPY.about.eyebrow[locale]} title={UI_COPY.about.heading[locale]} />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease }}
          className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-muted sm:text-lg"
        >
          {PROFILE.summary[locale]}
        </motion.p>

        <div
          ref={containerRef}
          className="bg-dot-grid mt-12 rounded-2xl border border-line bg-surface/60 p-8 sm:p-12"
        >
          <p className="font-mono-tech mb-4 text-center text-xs font-semibold tracking-widest text-accent uppercase">
            {locale === 'es' ? '01 · CRITERIO DE INGENIERÍA' : '01 · ENGINEERING PRINCIPLE'}
          </p>
          <p className="font-display mx-auto max-w-4xl text-center text-2xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
            {reduceMotion
              ? words.join(' ')
              : words.map((word, index) => {
                  const start = index / words.length;
                  const end = Math.min(1, start + 1.8 / words.length);
                  return (
                    <HighlightWord
                      key={`${locale}-${index}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
          </p>
        </div>
      </div>
    </section>
  );
}
