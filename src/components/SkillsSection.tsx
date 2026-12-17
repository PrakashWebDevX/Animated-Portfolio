import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Orbit, Sparkles } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillCategory, SkillItem } from '../types/portfolio';
import { TechIcon } from './TechIcon';
import { SplitText } from './SplitText';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'AI & Agent Engineering',
  'Database',
  'Cloud & Development',
  '3D & Interaction',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(SKILLS_DATA[0]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const orbitalNodes = useMemo(() => filteredSkills.slice(0, 8), [filteredSkills]);

  return (
    <section
      id="skills"
      className="relative z-10 bg-[#050507]/58 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md">
            <Orbit className="h-3.5 w-3.5" />
            <span>03 / Technology Universe</span>
          </div>
          <SplitText
            text="MY TECHNOLOGY ECOSYSTEM."
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Official tools, frameworks, databases, and agentic AI systems powering my engineering
            stack. Hover or select any node to inspect its role.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="gsap-reveal mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  const nextFirst =
                    category === 'All'
                      ? SKILLS_DATA[0]
                      : SKILLS_DATA.find((s) => s.category === category);
                  if (nextFirst) setActiveSkill(nextFirst);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border border-cyan-400/50 bg-gradient-to-r from-blue-600/35 to-cyan-500/25 text-white shadow-[0_0_20px_rgba(6,182,212,0.22)]'
                    : 'border border-white/10 bg-white/[0.04] text-slate-300 backdrop-blur-md hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Ecosystem Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Dark Orbital Visualizer + Inspector Card */}
          <div className="gsap-reveal lg:col-span-5 space-y-6">
            <div className="glass-panel relative flex h-[320px] items-center justify-center overflow-hidden rounded-3xl p-6 text-white">
              <div
                className="pointer-events-none absolute h-60 w-60 rounded-full border border-cyan-400/20 animate-spin-slow"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute h-40 w-40 rounded-full border border-dashed border-blue-500/30 animate-spin-reverse"
                aria-hidden="true"
              />

              <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-cyan-400/40 bg-[#0b1022]/95 shadow-[0_0_30px_rgba(34,211,238,0.28)]">
                <TechIcon iconKey={activeSkill.id} className="h-8 w-8" />
                <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-cyan-200">
                  Core
                </span>
              </div>

              {orbitalNodes.map((node, idx) => {
                const angle = (idx / Math.max(1, orbitalNodes.length)) * Math.PI * 2 - Math.PI / 2;
                const radius = idx % 2 === 0 ? 114 : 84;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isSelected = activeSkill.id === node.id;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveSkill(node)}
                    onClick={() => setActiveSkill(node)}
                    aria-label={`Inspect ${node.name}`}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    className={`absolute z-10 flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
                      isSelected
                        ? 'scale-115 border-cyan-300 bg-cyan-500/25 shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                        : 'border-white/15 bg-[#0c0f18]/90 hover:border-cyan-400/60 hover:scale-110'
                    }`}
                  >
                    <TechIcon iconKey={node.id} className="h-5 w-5" />
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="glass-panel rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]">
                      <TechIcon iconKey={activeSkill.id} className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                        {activeSkill.category}
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        {activeSkill.name}
                      </h3>
                    </div>
                  </div>
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                </div>

                <p className="mt-4 font-mono text-xs font-semibold text-blue-300">
                  {activeSkill.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {activeSkill.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Interactive Technology Grid */}
          <div className="lg:col-span-7">
            <div className="gsap-stagger-grid grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filteredSkills.map((skill) => {
                const isSelected = activeSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setActiveSkill(skill)}
                    onClick={() => setActiveSkill(skill)}
                    className={`gsap-stagger-item group flex flex-col items-start gap-3 rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'border-cyan-400/55 bg-gradient-to-br from-blue-600/20 to-cyan-500/15 shadow-[0_12px_32px_rgba(6,182,212,0.18)] -translate-y-0.5'
                        : 'border-white/10 bg-[#0b0d14]/75 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110">
                      <TechIcon iconKey={skill.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white">{skill.name}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400 line-clamp-1">{skill.role}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider mx-auto mt-24 max-w-7xl opacity-50" />
    </section>
  );
}
