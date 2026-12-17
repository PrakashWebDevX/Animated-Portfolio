import { useRef } from 'react';
import { Briefcase, GraduationCap, BookOpen, Calendar } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';
import { TechIcon } from './TechIcon';
import { SplitText } from './SplitText';

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const getTypeIcon = (type: string) => {
    if (type === 'Education') return <GraduationCap className="h-4 w-4 text-cyan-300" />;
    if (type === 'Internship') return <Briefcase className="h-4 w-4 text-blue-300" />;
    return <BookOpen className="h-4 w-4 text-violet-300" />;
  };

  return (
    <section
      id="journey"
      className="relative z-10 bg-[#050507]/58 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md">
            <span>02 / Journey &amp; Experience</span>
          </div>
          <SplitText
            text={'EVERY GREAT PRODUCT\nSTARTS WITH CURIOSITY.'}
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Academic foundation in Artificial Intelligence &amp; Data Science, paired with hands-on
            AI agent internships and full-stack engineering training.
          </p>
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative mt-16 pl-6 sm:pl-10">
          {/* Animated vertical connecting line */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-white/10 sm:left-4"
            aria-hidden="true"
          >
            <div className="timeline-progress-line h-full w-full origin-top bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500" />
          </div>

          <div className="space-y-10">
            {TIMELINE_ENTRIES.map((entry, index) => {
              const isExperienceStart = index === 1;
              return (
                <div
                  key={entry.id}
                  id={isExperienceStart ? 'experience' : undefined}
                  className="gsap-reveal relative scroll-mt-28"
                >
                  {/* Milestone Node */}
                  <div
                    className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/60 bg-[#050507] shadow-[0_0_16px_rgba(34,211,238,0.5)] sm:-left-[33px]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  </div>

                  {/* Floating Timeline Card */}
                  <article className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200">
                        {getTypeIcon(entry.type)}
                        <span>{entry.type}</span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-cyan-200">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{entry.period}</span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-base font-medium text-blue-300">
                        {entry.organization}
                      </p>
                      {entry.subtitle && (
                        <p className="mt-1 font-mono text-xs text-slate-400">{entry.subtitle}</p>
                      )}
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {entry.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      {entry.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          <TechIcon iconKey={tech} className="h-3.5 w-3.5" />
                          <span className="capitalize">{tech}</span>
                        </span>
                      ))}
                    </div>

                    {entry.note && (
                      <p className="mt-4 font-mono text-[11px] text-slate-500">{entry.note}</p>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
