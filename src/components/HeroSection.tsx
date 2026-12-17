import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string, label?: string) => void;
}

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [profileExpanded, setProfileExpanded] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-seq',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
      gsap.fromTo(
        '.hero-portrait-stage',
        { opacity: 0, scale: 0.94, y: 18 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.95,
          delay: 0.35,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    });
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!profileExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProfileExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [profileExpanded]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
    });
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handlePortraitLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen w-full bg-[#050507]/56 pt-28 pb-16 text-white transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Lusion-Style Editorial Header Grid */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="hero-seq mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-200">
                {PERSONAL_INFO.projectName}
              </span>
            </div>

            <p className="hero-seq font-mono text-xs font-semibold uppercase tracking-[0.34em] text-slate-300">
              HELLO, I&apos;M
            </p>

            <SplitText
              text="PRAKASH."
              as="h1"
              mode="chars"
              effect="mask"
              immediate
              stagger={0.045}
              duration={0.9}
              className="mt-1 font-display text-6xl font-extrabold leading-[0.9] tracking-[-0.04em] text-white sm:text-8xl lg:text-[6.75rem]"
            />
          </div>

          <div className="lg:col-span-5 lg:pb-3">
            <SplitText
              text={`${PERSONAL_INFO.roleTitle}.\nEngineering Intelligent Agents.`}
              as="h2"
              mode="lines"
              effect="blur"
              immediate
              delay={0.22}
              stagger={0.1}
              className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl"
            />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              {PERSONAL_INFO.heroSubtitle}
            </p>
          </div>
        </div>

        {/* Lusion-style Crosshair Divider */}
        <div className="my-8 flex items-center justify-between text-xs font-mono text-slate-500">
          <span>+</span>
          <span className="h-[1px] flex-1 mx-4 bg-white/10" />
          <span className="tracking-[0.26em] uppercase text-[10px] text-cyan-300/80">
            Interactive 3D Dimension
          </span>
          <span className="h-[1px] flex-1 mx-4 bg-white/10" />
          <span>+</span>
        </div>

        {/* Dark Cinematic Rounded Stage Container */}
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/15 bg-[#06070d]/92 p-6 text-white shadow-[0_36px_90px_rgba(5,8,20,0.34)] backdrop-blur-xl sm:p-10 lg:p-12">
          {/* Subtle internal blue atmospheric glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.35),rgba(6,182,212,0.14)_45%,transparent_70%)] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Stage Content & Glass CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-slate-200 backdrop-blur-md">
                  Independent AI Agent Developer
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-slate-200 backdrop-blur-md">
                  Full-Stack Web Developer
                </span>
                <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1.5 text-cyan-200 backdrop-blur-md">
                  Founder of PRTECH.AI
                </span>
              </div>

              <SplitText
                text={'Bold Ideas.\nBuilt Into Reality.'}
                as="p"
                mode="words"
                effect="mask"
                immediate
                delay={0.35}
                className="font-display text-3xl font-bold leading-[1.06] text-white sm:text-5xl"
              />

              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Combining autonomous multi-agent architectures, RAG systems, and interactive WebGL
                craftsmanship into high-impact digital products.
              </p>

              {/* Consistent Glassmorphism CTA System */}
              <div className="hero-seq flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticButton
                  variant="primary"
                  onClick={() => onNavigateSection('journey', 'Journey')}
                  cursorLabel="EXPLORE"
                >
                  <span>Explore My Journey</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  variant="secondary"
                  onClick={() => onNavigateSection('projects', 'Selected Works')}
                  cursorLabel="WORKS"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  variant="ghost"
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  cursorLabel="PDF"
                >
                  <Download className="h-4 w-4 text-cyan-300" />
                  <span>Download Resume</span>
                </MagneticButton>
              </div>
            </div>

            {/* Right Clickable Floating Portrait Composition */}
            <div className="hero-portrait-stage flex items-center justify-center lg:col-span-5">
              <div
                ref={frameRef}
                role="button"
                tabIndex={0}
                onClick={() => setProfileExpanded(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setProfileExpanded(true);
                  }
                }}
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                data-cursor-label="PROFILE"
                aria-label="Open full-screen profile introduction for Prakash Annadurai"
                style={{
                  transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group relative flex h-[340px] w-[290px] cursor-pointer items-center justify-center sm:h-[400px] sm:w-[340px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-3xl"
              >
                {/* Orbital rings */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-full border border-cyan-400/25 animate-spin-slow"
                  aria-hidden="true"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_#22d3ee]" />
                </div>

                {/* Floating Glass Portrait Card */}
                <div className="relative h-[88%] w-[88%] overflow-hidden rounded-[2rem] border border-white/20 bg-[#050507] shadow-[0_30px_80px_rgba(0,0,0,0.85),0_0_45px_rgba(29,78,216,0.28)] animate-float transition-all duration-500 group-hover:border-cyan-400/60 group-hover:scale-[1.02]">
                  <img
                    src={PERSONAL_INFO.heroFloatingPortraitUrl}
                    alt="Portrait of Prakash Annadurai, Independent AI Agent Developer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />

                  {/* Subtle blue rim light */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(130deg, rgba(34,211,238,0.18) 0%, transparent 36%, transparent 66%, rgba(29,78,216,0.28) 100%)',
                    }}
                  />

                  {/* Mouse spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: spotlight.active ? 1 : 0,
                      background: `radial-gradient(circle 180px at ${spotlight.x}% ${spotlight.y}%, rgba(34,211,238,0.22), transparent 72%)`,
                    }}
                  />

                  {/* Top click-to-expand hint pill */}
                  <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050507]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200 backdrop-blur-md transition-all group-hover:border-cyan-400/60 group-hover:bg-blue-600/50">
                    <Maximize2 className="h-3 w-3" />
                    <span>Open Profile</span>
                  </div>

                  {/* Bottom identity bar */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/15 bg-[#050507]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-display text-xs font-semibold text-white">
                        {PERSONAL_INFO.fullName}
                      </p>
                      <p className="font-mono text-[10px] text-cyan-300">
                        Click to expand experience
                      </p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll prompt */}
        <div className="mt-8 flex items-center justify-center">
          <button
            type="button"
            onClick={() => onNavigateSection('about', 'About')}
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-200 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <span>Scroll to Explore</span>
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Full-Screen Interactive Portrait Profile Modal */}
      <AnimatePresence>
        {profileExpanded && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(8% at 75% 45%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
            exit={{ opacity: 0, clipPath: 'circle(6% at 75% 45%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Prakash Annadurai Full Profile"
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#050509]/95 p-4 text-white backdrop-blur-2xl sm:p-8"
          >
            <div className="relative mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 rounded-[2.25rem] border border-white/15 bg-gradient-to-br from-[#0b1022]/90 via-[#070912]/95 to-[#050507] p-6 shadow-[0_32px_90px_rgba(29,78,216,0.3)] sm:p-10 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setProfileExpanded(false)}
                aria-label="Close profile view"
                className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
              >
                <X className="h-5 w-5" />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.45 }}
                className="lg:col-span-5"
              >
                <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-3xl border border-cyan-400/35 shadow-[0_24px_60px_rgba(37,99,235,0.35)]">
                  <img
                    src={PERSONAL_INFO.heroFloatingPortraitUrl}
                    alt="Prakash Annadurai Portrait"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050509]/80 via-transparent to-transparent" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.5 }}
                className="lg:col-span-7 space-y-5 pr-2"
              >
                <span className="inline-block rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-200">
                  Digital Profile Dimension
                </span>

                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  {PERSONAL_INFO.fullName}
                </h2>
                <p className="font-display text-lg text-cyan-300">
                  {PERSONAL_INFO.roleTitle} • Founder of PRTECH.AI
                </p>

                <div className="space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {ABOUT_DATA.paragraphs.slice(0, 2).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {ABOUT_DATA.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <MagneticButton
                    variant="primary"
                    onClick={() => {
                      setProfileExpanded(false);
                      onNavigateSection('journey', 'Journey');
                    }}
                    cursorLabel="GO"
                  >
                    <span>Explore My Journey</span>
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>

                  <MagneticButton
                    variant="secondary"
                    onClick={() => setProfileExpanded(false)}
                  >
                    <span>Close Profile</span>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
