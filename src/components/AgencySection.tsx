import { useEffect, useState } from 'react';
import { ArrowRight, Boxes, CheckCircle2, ExternalLink } from 'lucide-react';
import { AGENCY_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

export function AgencySection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % AGENCY_DATA.pipeline.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const currentStage = AGENCY_DATA.pipeline[activeStepIndex];

  return (
    <section
      id="agency"
      className="relative z-10 bg-[#050507]/60 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-blue-300 backdrop-blur-md">
            <Boxes className="h-3.5 w-3.5" />
            <span>05 / Agency Showcase</span>
          </div>
          <SplitText
            text={'BUILDING INTELLIGENT\nDIGITAL FUTURES.'}
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
        </div>

        {/* Agency Overview & Abstract 3D Monogram */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="gsap-reveal lg:col-span-7 glass-panel rounded-[2rem] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
                  {AGENCY_DATA.tagline}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">
                  {AGENCY_DATA.name}
                </h3>
              </div>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs text-cyan-200">
                Founded by Prakash
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {AGENCY_DATA.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {AGENCY_DATA.services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                variant="primary"
                href={PERSONAL_INFO.socials.prtech}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="AGENCY"
              >
                <span>Explore PRTECH.AI</span>
                <ExternalLink className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                href={PERSONAL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Instagram</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                variant="ghost"
                href={PERSONAL_INFO.socials.x}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>X / Twitter</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Interactive Monogram */}
          <div className="gsap-reveal lg:col-span-5 flex items-center justify-center">
            <div className="glass-panel relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-[2rem] p-8">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25),rgba(6,182,212,0.12)_45%,transparent_72%)]"
                aria-hidden="true"
              />
              <div className="relative flex flex-col items-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-cyan-400/45 bg-white/95 p-5 shadow-[0_0_60px_rgba(37,99,235,0.45)] transition-transform duration-700 hover:rotate-6 hover:scale-105">
                  <img
                    src={PERSONAL_INFO.prtechLogoUrl}
                    alt="PRTECH.AI Official Logo"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="mt-6 font-display text-lg font-bold tracking-[0.22em] text-white">
                  PRTECH.AI
                </p>
                <p className="mt-1 font-mono text-xs text-cyan-300">
                  Autonomous Agent Architecture
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 8-Stage Animated AI Workflow */}
        <div className="gsap-reveal mt-10 glass-panel rounded-[2rem] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300">
                Agentic Engineering Pipeline
              </p>
              <h4 className="mt-1 font-display text-xl font-bold text-white">
                8-Stage Autonomous Delivery Flow
              </h4>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Active Stage: <strong className="text-cyan-300">{currentStage.stage}</strong>
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {AGENCY_DATA.pipeline.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-cyan-400/60 bg-gradient-to-br from-blue-600/25 to-cyan-500/15 shadow-[0_0_24px_rgba(6,182,212,0.25)] -translate-y-0.5'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                  }`}
                >
                  <span className="font-mono text-[10px] text-slate-400">0{idx + 1}</span>
                  <span className="mt-1 font-display text-xs font-bold tracking-wider text-white">
                    {step.stage}
                  </span>
                  {isActive && (
                    <span className="mt-2 h-1 w-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#080a10]/85 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200">
                {currentStage.stage}
              </span>
              <span className="font-display text-sm font-semibold text-white">
                {currentStage.role}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{currentStage.summary}</p>
          </div>
        </div>
      </div>

      <div className="section-divider mx-auto mt-24 max-w-7xl opacity-60" />
    </section>
  );
}
