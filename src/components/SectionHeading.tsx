import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-sm font-semibold text-accent sm:text-base">{eyebrow}</p>
      <h2 className="mt-2 text-4xl text-ink sm:text-5xl lg:text-6xl">{title}</h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed text-muted sm:text-xl max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
