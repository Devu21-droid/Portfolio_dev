import { useEffect, useRef, useState } from 'react';

type RevealState = 'visible' | 'above' | 'below';

export interface HeadingSegment {
  text: string;
  charClassName?: string;
}

interface SplitRevealHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text?: string;
  segments?: HeadingSegment[];
  className?: string;
  /** Delay between consecutive characters in ms (default 26ms). */
  staggerMs?: number;
  /** Optional gate (e.g. wait until preloader exits for the hero heading). */
  ready?: boolean;
  /** Optional ref forwarding for 3D tilt or parent measurements. */
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
}

export function SplitRevealHeading({
  as: Tag = 'h2',
  text,
  segments,
  className = '',
  staggerMs = 26,
  ready = true,
  headingRef,
}: SplitRevealHeadingProps) {
  const localRef = useRef<HTMLHeadingElement>(null);
  const [revealState, setRevealState] = useState<RevealState>(() => {
    if (typeof window === 'undefined') return 'visible';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'visible'
      : 'below';
  });

  const resolvedSegments: HeadingSegment[] =
    segments ?? (text ? [{ text }] : []);

  const fullText = resolvedSegments.map((s) => s.text).join('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setRevealState('visible');
      return;
    }

    if (!ready) return;

    const el = headingRef?.current ?? localRef.current;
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
      { threshold: 0.1, rootMargin: '-20px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ready, headingRef]);

  let charCounter = 0;

  return (
    <Tag
      ref={headingRef ?? localRef}
      aria-label={fullText}
      data-reveal-state={revealState}
      className={`split-heading ${revealState === 'visible' ? 'is-revealed' : ''} ${className}`.trim()}
    >
      {resolvedSegments.map((segment, segIdx) => {
        const parts = segment.text.split(/(\s+)/);
        return parts.map((part, partIdx) => {
          if (/^\s+$/.test(part)) {
            return (
              <span key={`${segIdx}-${partIdx}`} aria-hidden="true">
                {part}
              </span>
            );
          }

          if (!part) return null;

          return (
            <span
              key={`${segIdx}-${partIdx}`}
              className="split-word"
              aria-hidden="true"
            >
              {Array.from(part).map((char, cIdx) => {
                const delay = Math.min(charCounter * staggerMs, 640);
                charCounter++;
                return (
                  <span
                    key={cIdx}
                    className={`split-char ${segment.charClassName ?? ''}`.trim()}
                    style={{ '--char-delay': `${delay}ms` } as React.CSSProperties}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          );
        });
      })}
    </Tag>
  );
}
