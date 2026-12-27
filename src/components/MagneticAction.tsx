import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';

interface CommonProps {
  children: ReactNode;
  className?: string;
}

type MagneticButtonProps =
  | (CommonProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | (CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>);

export function MagneticAction(props: MagneticButtonProps) {
  const elRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = elRef.current;
    if (el) el.style.transform = '';
  };

  if ('href' in props && props.href) {
    const { children, className = 'btn-primary', ...rest } = props;
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        className={className}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { children, className = 'btn-primary', type = 'button', ...rest } = props as CommonProps &
    ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </button>
  );
}
