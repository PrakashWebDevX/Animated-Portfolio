import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SectionTransitionOverlayProps {
  transitionKey: number;
  targetLabel: string;
  onMidpoint: () => void;
  onComplete: () => void;
}

export function SectionTransitionOverlay({
  transitionKey,
  targetLabel,
  onMidpoint,
  onComplete,
}: SectionTransitionOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transitionKey === 0) return;
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!overlay || !label) return;

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.set(overlay, {
      display: 'flex',
      clipPath: 'circle(0% at 50% 50%)',
    })
      .set(label, { opacity: 0, y: 20, scale: 0.96 })
      .to(overlay, {
        clipPath: 'circle(150% at 50% 50%)',
        duration: 0.48,
        ease: 'power4.inOut',
      })
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.25,
          ease: 'power3.out',
        },
        '-=0.2'
      )
      .add(() => {
        onMidpoint();
      })
      .to(label, {
        opacity: 0,
        y: -16,
        duration: 0.2,
        ease: 'power2.in',
      })
      .to(overlay, {
        clipPath: 'circle(0% at 50% 0%)',
        duration: 0.52,
        ease: 'power4.inOut',
      })
      .set(overlay, { display: 'none' });

    return () => {
      tl.kill();
    };
  }, [transitionKey, onComplete, onMidpoint]);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden items-center justify-center bg-gradient-to-br from-[#0d2b8a] via-[#1d4ed8] to-[#04060d]"
    >
      {/* Subtle glowing core inside transition portal */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-3xl" />
      <div ref={labelRef} className="relative z-10 text-center px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-cyan-200/80">
          PRAKASH — DIGITAL DIMENSION
        </p>
        <p className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl">
          {targetLabel}
        </p>
      </div>
    </div>
  );
}
