import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, Sparkles, X } from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO, TIMELINE_ENTRIES } from '../data/portfolioData';
import { SplitText } from './SplitText';
import { MagneticButton } from './MagneticButton';

export function AboutSection() {
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    if (!storyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [storyOpen]);

  return (
    <section
      id="about"
      className="relative z-10 bg-[#050507]/58 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial SplitText Header */}
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>01 / Identity &amp; Vision</span>
          </div>

          <SplitText
            text={ABOUT_DATA.heading}
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />

          <SplitText
            text={ABOUT_DATA.subtitle}
            as="p"
            mode="lines"
            effect="blur"
            delay={0.12}
            className="mt-4 font-display text-xl font-medium text-cyan-300 sm:text-2xl"
          />
        </div>

        {/* Interactive Click-to-Expand 0PHASE Editorial Rectangle */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => setStoryOpen(true)}
            data-cursor-label="OPEN"
            className="group relative w-full overflow-hidden rounded-[2rem] border border-blue-500/25 bg-gradient-to-r from-[#070b18]/95 via-[#0c1638]/95 to-[#060913]/95 p-7 text-left text-white shadow-[0_28px_70px_rgba(12,24,60,0.22)] transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_32px_85px_rgba(29,78,216,0.34)] sm:p-10"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl transition-transform duration-700 group-hover:scale-125"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-cyan-300">
                  <span>0PHASE // ABOUT ME</span>
                </div>
                <p className="font-display text-2xl font-bold leading-snug text-white sm:text-4xl">
                  &ldquo;Curiosity turns into ideas.
                  <br />
                  Ideas turn into engineering.&rdquo;
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all group-hover:border-cyan-300 group-hover:bg-blue-600/70">
                <span>Open Editorial Chapter</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
        </div>

        {/* Main About Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <div className="gsap-reveal gsap-parallax-portrait lg:col-span-5">
            <div className="glass-panel group relative overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#050507]">
                <img
                  src={PERSONAL_INFO.portraitUrl}
                  alt="Prakash Annadurai"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#080a10]/85 px-4 py-3 text-white backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold">{PERSONAL_INFO.fullName}</p>
                    <p className="text-xs text-slate-300">B.Tech AI &amp; Data Science • 3rd Year</p>
                  </div>
                  <Cpu className="h-5 w-5 text-cyan-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Narrative, Focus Areas & Verified Stats */}
          <div className="gsap-reveal lg:col-span-7 space-y-8">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
              {ABOUT_DATA.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'text-lg font-semibold text-white sm:text-xl'
                      : 'text-base text-slate-300 sm:text-lg'
                  }`}
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Professional Focus */}
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                <Layers className="h-4 w-4 text-cyan-400" />
                <span>Professional Focus</span>
              </div>
              <div className="gsap-stagger-grid grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_DATA.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="gsap-stagger-item glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl px-4 py-3.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                    <span className="text-sm font-semibold text-white">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Stats Only */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_DATA.verifiedStats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl p-4 text-center sm:text-left"
                >
                  <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug text-slate-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Expanded About Story Chapter */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(18% 8% 18% 8% round 2rem)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0rem)' }}
            exit={{ opacity: 0, clipPath: 'inset(18% 8% 18% 8% round 2rem)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="About Prakash Expanded Editorial Story"
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#05050a]/96 p-4 text-white backdrop-blur-2xl sm:p-10"
          >
            {/* Ambient flowing blue accents */}
            <div
              className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl animate-pulse-glow"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-pulse-glow"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full max-w-4xl rounded-[2.25rem] border border-white/15 bg-[#090c17]/90 p-6 shadow-[0_32px_90px_rgba(29,78,216,0.3)] sm:p-12">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-300">
                    0PHASE // EDITORIAL STORY
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                    Curiosity Turns Into Ideas. Ideas Turn Into Engineering.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  aria-label="Close About story view"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 space-y-5">
                {ABOUT_DATA.paragraphs.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16 + i * 0.12, duration: 0.5 }}
                    className="text-base leading-relaxed text-slate-200 sm:text-lg"
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {TIMELINE_ENTRIES.map((entry, idx) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42 + idx * 0.1, duration: 0.45 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                      {entry.period}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white">{entry.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{entry.organization}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <MagneticButton variant="primary" onClick={() => setStoryOpen(false)}>
                  <span>Return to Portfolio</span>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
