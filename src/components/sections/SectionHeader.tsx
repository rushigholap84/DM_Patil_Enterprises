import { type ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}: Props) {
  return (
    <Reveal className={center ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <span
          className={
            light
              ? 'section-eyebrow text-primary-300'
              : 'section-eyebrow'
          }
        >
          <span className="h-px w-6 bg-current opacity-50" />
          {eyebrow}
        </span>
      )}
      <h2
        className={
          'mt-3 text-3xl sm:text-4xl font-extrabold leading-tight ' +
          (light ? 'text-white' : 'text-ink-900')
        }
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={
            'mt-4 text-base sm:text-lg leading-relaxed ' +
            (light ? 'text-ink-300' : 'text-ink-600')
          }
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
