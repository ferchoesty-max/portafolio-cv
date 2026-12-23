interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="font-mono-tech text-[11px] font-semibold tracking-[0.32em] text-accent uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl sm:leading-[1.05]">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-5 block h-px w-16 bg-linear-to-r from-accent to-accent-2 ${centered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p className={`mt-5 text-sm leading-relaxed text-muted sm:text-base ${centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
