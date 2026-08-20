import { type ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article' | 'span';
}

/**
 * Wraps children in an element that fades/slides into view on scroll.
 * Uses the `.reveal` / `.is-visible` CSS classes.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: RevealProps) {
  const { ref, isVisible } = useReveal();
  return (
    <Tag
      ref={ref as never}
      className={cn('reveal', isVisible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
