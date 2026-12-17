import React, { useRef, useState } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost' | 'glass-light';
  cursorLabel?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  download,
  type = 'button',
  variant = 'primary',
  cursorLabel,
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouch || reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.2, y: relY * 0.2 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const triggerRipple = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2';

  const variantStyles = {
    primary:
      'border border-blue-400/40 bg-gradient-to-r from-[#1d4ed8]/90 via-[#2563eb]/85 to-[#06b6d4]/85 bg-[length:200%_auto] text-white shadow-[0_12px_32px_rgba(29,78,216,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-right hover:border-cyan-300/70 hover:shadow-[0_16px_40px_rgba(6,182,212,0.38)]',
    secondary:
      'border border-white/15 bg-white/[0.06] text-white shadow-[0_10px_28px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-blue-400/50 hover:bg-blue-500/15 hover:shadow-[0_14px_32px_rgba(29,78,216,0.22)]',
    ghost:
      'border border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white',
    'glass-light':
      'border border-slate-900/12 bg-white/70 text-[#0a0b10] shadow-[0_12px_30px_rgba(10,15,30,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-blue-600/45 hover:bg-white/90 hover:text-[#1d4ed8] hover:shadow-[0_16px_36px_rgba(29,78,216,0.16)]',
  }[variant];

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const innerContent = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="pointer-events-none absolute h-16 w-16 rounded-full bg-cyan-300/40 animate-glass-ripple"
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        download={download}
        onClick={(e) => {
          triggerRipple(e);
          onClick?.();
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        data-cursor-label={cursorLabel}
        aria-label={ariaLabel}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={(e) => {
        triggerRipple(e);
        onClick?.();
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      data-cursor-label={cursorLabel}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variantStyles} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {innerContent}
    </button>
  );
}
