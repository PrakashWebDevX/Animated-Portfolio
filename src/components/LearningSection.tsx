import { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { LEARNING_INTERESTS } from '../data/portfolioData';
import { SplitText } from './SplitText';

export function LearningSection() {
  const [selected, setSelected] = useState(LEARNING_INTERESTS[0]);

  return (
    <section
      id="learning"
      className="relative z-10 bg-[#050507]/60 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300 backdrop-blur-md">
            <Compass className="h-3.5 w-3.5" />
            <span>06 / Active Learning &amp; R&amp;D</span>
          </div>
          <SplitText
            text={'ALWAYS BUILDING.\nALWAYS EVOLVING.'}
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Active research areas and engineering directions I am continuously exploring and
            sharpening.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="gsap-reveal lg:col-span-6">
            <div className="glass-panel relative flex h-[380px] items-center justify-center overflow-hidden rounded-[2rem] p-6">
              <div
                className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-white/10 animate-spin-slow"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute h-[215px] w-[215px] rounded-full border border-cyan-400/20 animate-spin-reverse"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute h-[130px] w-[130px] rounded-full border border-blue-500/30"
                aria-hidden="true"
              />

              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-cyan-400/40 bg-[#080b12]/95 text-center shadow-[0_0_35px_rgba(34,211,238,0.28)]">
                <Sparkles className="h-5 w-5 text-cyan-300" />
                <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-slate-300">
                  Evolving
                </span>
              </div>

              {LEARNING_INTERESTS.map((item, idx) => {
                const angle = (idx / LEARNING_INTERESTS.length) * Math.PI * 2 - Math.PI / 2;
                const radius = item.ring === 'Inner Orbit' ? 86 : item.ring === 'Mid Orbit' ? 124 : 154;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isSelected = selected.title === item.title;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setSelected(item)}
                    onClick={() => setSelected(item)}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    aria-label={item.title}
                    className={`absolute z-20 flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-mono font-bold transition-all duration-300 ${
                      isSelected
                        ? 'scale-125 border-cyan-300 bg-cyan-500/30 text-white shadow-[0_0_20px_rgba(34,211,238,0.6)]'
                        : 'border-white/20 bg-[#0c0f18]/90 text-slate-300 hover:border-cyan-400/60 hover:scale-110'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="gsap-reveal lg:col-span-6 space-y-5">
            <div className="glass-panel rounded-3xl p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                {selected.ring} • Active Exploration
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">{selected.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{selected.focus}</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {LEARNING_INTERESTS.map((item, idx) => {
                const active = selected.title === item.title;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setSelected(item)}
                    onClick={() => setSelected(item)}
                    className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs text-cyan-400">0{idx + 1}</span>
                    <span className="text-sm font-medium">{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
