import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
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
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45']
  });

  const words = STATEMENTS[locale];

  return (
    <section
      ref={containerRef}
      className="border-b border-[var(--border)] bg-[#0b0d12] py-16 text-white sm:py-24 dark:bg-[#0d111a]"
      aria-label={locale === 'es' ? 'Principio de ingeniería' : 'Engineering principle'}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono-tech mb-4 text-xs font-semibold tracking-widest text-blue-400 uppercase">
          {locale === 'es' ? '01 · CRITERIO DE INGENIERÍA' : '01 · ENGINEERING PRINCIPLE'}
        </p>
        <p className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {words.map((word, index) => {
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
    </section>
  );
}
