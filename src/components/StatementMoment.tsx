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
  const opacity = useTransform(progress, range, [0.55, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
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
    <section id="sobre-mi" aria-label={UI_COPY.about.heading[locale]} className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={UI_COPY.about.eyebrow[locale]} title={UI_COPY.about.heading[locale]} />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
          className="mt-12 max-w-3xl text-xl leading-relaxed text-muted sm:mt-16 sm:text-2xl"
        >
          {PROFILE.summary[locale]}
        </motion.p>

        <div ref={containerRef} className="mt-16 sm:mt-24">
          <p className="max-w-5xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-ink break-words sm:text-5xl lg:text-6xl">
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
