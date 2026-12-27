import { useEffect, useRef, useState } from 'react';

type RevealState = 'visible' | 'above' | 'below';

interface WordRevealTextProps {
  as?: 'p' | 'span' | 'div';
  text: string;
  className?: string;
  /** Delay between consecutive words in ms (default 30ms). */
  staggerMs?: number;
  /** Optional gate (e.g., wait until preloader completes for Hero intro). */
  ready?: boolean;
}

export function WordRevealText({
  as: Tag = 'p',
  text,
  className = '',
  staggerMs = 30,
  ready = true,
}: WordRevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealState, setRevealState] = useState<RevealState>(() => {
    if (typeof window === 'undefined') return 'visible';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'visible'
      : 'below';
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setRevealState('visible');
      return;
    }

    if (!ready) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState('visible');
          } else {
            setRevealState(entry.boundingClientRect.top < 0 ? 'above' : 'below');
          }
        }
      },
      { threshold: 0.08, rootMargin: '-18px 0px -18px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  const parts = text.split(/(\s+)/);
  let wordIndex = 0;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      data-reveal-state={revealState}
      className={`word-reveal ${revealState === 'visible' ? 'is-revealed' : ''} ${className}`.trim()}
    >
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {parts.map((part, idx) => {
          if (/^\s+$/.test(part)) {
            return part;
          }
          if (!part) return null;

          const delay = Math.min(wordIndex * staggerMs, 640);
          wordIndex++;

          return (
            <span
              key={idx}
              className="word-reveal-item"
              style={{ '--word-delay': `${delay}ms` } as React.CSSProperties}
            >
              {part}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
