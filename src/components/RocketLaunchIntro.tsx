import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RocketLaunchIntroProps {
  onComplete: () => void;
}

const SMOKE_PUFFS = [
  { id: 1, x: -70, y: 10, size: 120, delay: 0.0 },
  { id: 2, x: 75, y: 14, size: 130, delay: 0.05 },
  { id: 3, x: -25, y: 24, size: 150, delay: 0.02 },
  { id: 4, x: 30, y: 20, size: 145, delay: 0.06 },
  { id: 5, x: -120, y: 28, size: 110, delay: 0.1 },
  { id: 6, x: 120, y: 26, size: 115, delay: 0.12 },
  { id: 7, x: 0, y: 36, size: 180, delay: 0.08 },
];

const SPARKS = [
  { id: 1, left: '46%', delay: 0.02, dx: -38, dy: 70 },
  { id: 2, left: '54%', delay: 0.06, dx: 42, dy: 80 },
  { id: 3, left: '49%', delay: 0.1, dx: -22, dy: 95 },
  { id: 4, left: '51%', delay: 0.04, dx: 26, dy: 88 },
  { id: 5, left: '47%', delay: 0.14, dx: -56, dy: 65 },
  { id: 6, left: '53%', delay: 0.12, dx: 52, dy: 68 },
];

export function RocketLaunchIntro({ onComplete }: RocketLaunchIntroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);
  const engineGlowRef = useRef<HTMLDivElement>(null);
  const exhaustBeamRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const seamFlashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Safety timeout so intro can never hang
    const safetyTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setDone(true);
      onComplete();
    }, 4600);

    const ctx = gsap.context(() => {
      const smokeEls = rootRef.current?.querySelectorAll('.rocket-smoke-puff') || [];
      const sparkEls = rootRef.current?.querySelectorAll('.rocket-spark') || [];

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          document.body.style.overflow = prevOverflow;
          setDone(true);
          onComplete();
        },
      });

      // Scene 1: Initial loading (0 -> 0.4s)
      tl.fromTo(
        rocketRef.current,
        { opacity: 0, y: 18, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out' }
      )
        // Scene 2: Rocket ignition (0.4s -> 1.0s)
        .to(loaderRef.current, { opacity: 0, y: 8, duration: 0.25 }, 'ignition')
        .to(
          engineGlowRef.current,
          { opacity: 1, scale: 1.35, duration: 0.55, ease: 'power2.out' },
          'ignition'
        )
        .to(
          exhaustBeamRef.current,
          { opacity: 0.95, scaleY: 1.2, duration: 0.55, ease: 'power2.out' },
          'ignition'
        )
        // Subtle camera shake during ignition
        .to(
          stageRef.current,
          {
            x: '+=3',
            y: '+=2',
            duration: 0.05,
            repeat: 11,
            yoyo: true,
            ease: 'sine.inOut',
          },
          'ignition+=0.1'
        )
        // Smoke expansion (0.7s overlap)
        .fromTo(
          smokeEls,
          { opacity: 0, scale: 0.35, y: 0 },
          {
            opacity: 0.72,
            scale: 1.55,
            y: 34,
            duration: 0.7,
            stagger: 0.04,
            ease: 'power2.out',
          },
          'ignition+=0.15'
        )
        .fromTo(
          sparkEls,
          { opacity: 0, y: 0, scale: 0.6 },
          {
            opacity: 1,
            y: 80,
            scale: 1.2,
            duration: 0.55,
            stagger: 0.04,
            ease: 'power1.out',
          },
          'ignition+=0.15'
        )
        // Scene 3: Rocket launch upward (~0.8s)
        .to(
          rocketRef.current,
          {
            y: '-115vh',
            scale: 0.9,
            duration: 0.8,
            ease: 'power4.in',
          },
          'launch'
        )
        .to(
          exhaustBeamRef.current,
          {
            scaleY: 2.8,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.in',
          },
          'launch+=0.1'
        )
        .to(
          smokeEls,
          {
            opacity: 0,
            scale: 2.2,
            duration: 0.65,
            ease: 'power2.out',
          },
          'launch+=0.15'
        )
        .to(
          sparkEls,
          { opacity: 0, duration: 0.35 },
          'launch+=0.1'
        )
        // Scene 4: Split-screen reveal (~0.9s)
        .to(
          seamFlashRef.current,
          { opacity: 0.95, scaleY: 1, duration: 0.25, ease: 'power2.out' },
          'split'
        )
        .to(
          leftPanelRef.current,
          { xPercent: -100, duration: 0.9, ease: 'power4.inOut' },
          'split+=0.08'
        )
        .to(
          rightPanelRef.current,
          { xPercent: 100, duration: 0.9, ease: 'power4.inOut' },
          'split+=0.08'
        )
        .to(
          seamFlashRef.current,
          { opacity: 0, duration: 0.4, ease: 'power2.out' },
          'split+=0.35'
        );
    }, rootRef);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onComplete, reducedMotion]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] overflow-hidden select-none pointer-events-auto"
    >
      {/* Split-screen Left & Right Dark Curtain Panels */}
      <div
        ref={leftPanelRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#04050a] border-r border-blue-500/20"
      />
      <div
        ref={rightPanelRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#04050a] border-l border-blue-500/20"
      />

      {/* Center Seam Blue Light Flash */}
      <div
        ref={seamFlashRef}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 scale-y-0 bg-gradient-to-b from-transparent via-cyan-300 to-transparent opacity-0 shadow-[0_0_40px_10px_rgba(34,211,238,0.65)]"
      />

      {/* Launch Stage */}
      <div
        ref={stageRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center"
      >
        {/* Subtle Blue Ambient Glow */}
        <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.28),rgba(6,182,212,0.12)_45%,transparent_72%)] blur-3xl" />

        {/* Rocket + Exhaust Assembly */}
        <div ref={rocketRef} className="relative flex flex-col items-center">
          {/* Futuristic 3D-Shaded SVG Spacecraft */}
          <svg
            width="88"
            height="168"
            viewBox="0 0 88 168"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]"
          >
            <defs>
              <linearGradient id="rocketHull" x1="22" y1="10" x2="66" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="45%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="rocketFin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="cockpitGlow" x1="44" y1="42" x2="44" y2="66" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>

            {/* Left & Right Stabilizer Fins */}
            <path d="M26 104L8 134L26 128V104Z" fill="url(#rocketFin)" />
            <path d="M62 104L80 134L62 128V104Z" fill="url(#rocketFin)" />

            {/* Main Fuselage */}
            <path
              d="M44 6C57 26 64 56 64 96V128H24V96C24 56 31 26 44 6Z"
              fill="url(#rocketHull)"
            />

            {/* Nose Cone Accent */}
            <path d="M44 6C50 16 54 27 57 38H31C34 27 38 16 44 6Z" fill="#1D4ED8" opacity="0.85" />

            {/* Illuminated Cockpit Viewport */}
            <circle cx="44" cy="56" r="9.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="44" cy="56" r="6" fill="url(#cockpitGlow)" />

            {/* Center Spine Detail */}
            <rect x="42.5" y="76" width="3" height="42" rx="1.5" fill="#0EA5E9" opacity="0.65" />

            {/* Thruster Nozzle */}
            <path d="M32 128H56L60 142H28L32 128Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
          </svg>

          {/* Engine Ignition Core Glow */}
          <div
            ref={engineGlowRef}
            className="pointer-events-none -mt-2 h-16 w-16 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#22d3ee_40%,#1d4ed8_75%,transparent_100%)] opacity-25 blur-md"
          />

          {/* Exhaust Plasma Trail */}
          <div
            ref={exhaustBeamRef}
            className="pointer-events-none -mt-10 h-40 w-8 origin-top rounded-full bg-gradient-to-b from-white via-cyan-300 to-transparent opacity-15 blur-md"
          />
        </div>

        {/* Volumetric Smoke Plumes */}
        <div className="pointer-events-none relative -mt-20 flex items-center justify-center">
          {SMOKE_PUFFS.map((puff) => (
            <div
              key={puff.id}
              style={{
                width: puff.size,
                height: puff.size,
                left: puff.x,
                top: puff.y,
              }}
              className="rocket-smoke-puff absolute -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.42)_0%,rgba(56,189,248,0.18)_48%,transparent_75%)] opacity-0 blur-2xl"
            />
          ))}
        </div>

        {/* Ignition Sparks */}
        <div className="pointer-events-none absolute inset-x-0 top-[56%]">
          {SPARKS.map((spark) => (
            <span
              key={spark.id}
              style={{ left: spark.left }}
              className="rocket-spark absolute h-1.5 w-1.5 rounded-full bg-cyan-200 opacity-0 shadow-[0_0_10px_#22d3ee]"
            />
          ))}
        </div>

        {/* Minimal Loading Indicator */}
        <div ref={loaderRef} className="mt-10 flex flex-col items-center gap-2.5">
          <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200/80">
            Launching Digital Dimension
          </p>
        </div>
      </div>
    </div>
  );
}
