import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 1024px)'
    ).matches;
    const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!canHover || !noReducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const hideCursor = () => {
      ring.classList.remove('is-visible', 'is-hovering');
      dot.classList.remove('is-visible');
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        hideCursor();
        return;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.classList.add('is-visible');
      dot.classList.add('is-visible');
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, textarea, [role="button"]'));
      ring.classList.toggle('is-hovering', interactive);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      const offset = ring.classList.contains('is-hovering') ? 26 : 17;
      ring.style.transform = `translate3d(${(ringX - offset).toFixed(1)}px, ${(ringY - offset).toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', hideCursor);
    window.addEventListener('blur', hideCursor);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
