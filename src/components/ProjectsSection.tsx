import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FolderKanban } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ProjectPreview } from './ProjectPreview';
import { TechIcon } from './TechIcon';
import { SplitText } from './SplitText';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 bg-[#050507]/58 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md">
              <FolderKanban className="h-3.5 w-3.5" />
              <span>04 / Featured Works</span>
            </div>
            <SplitText
              text="SELECTED WORKS."
              as="h2"
              mode="chars"
              effect="mask"
              stagger={0.03}
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
            />
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <SplitText
              text="Ideas transformed into intelligent digital products."
              as="p"
              mode="lines"
              effect="blur"
              className="font-display text-lg font-medium text-slate-300"
            />
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => {
            const isLead = index === 0;
            const primaryLink = project.links.find((l) => l.primary) || project.links[0];

            return (
              <article
                key={project.slug}
                className={`gsap-reveal glass-panel glass-panel-hover group relative overflow-hidden rounded-[2rem] p-6 sm:p-8 ${
                  isLead ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`grid grid-cols-1 gap-7 ${
                    isLead ? 'lg:grid-cols-12 lg:items-center lg:gap-10' : ''
                  }`}
                >
                  {/* Visual Preview */}
                  <Link
                    to={`/projects/${project.slug}`}
                    data-cursor-label="VIEW"
                    className={`block overflow-hidden rounded-2xl ${
                      isLead ? 'h-[280px] sm:h-[330px] lg:col-span-6' : 'h-[250px]'
                    }`}
                  >
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                      <ProjectPreview variant={project.previewVariant} title={project.title} />
                    </div>
                  </Link>

                  {/* Project Info */}
                  <div className={isLead ? 'lg:col-span-6' : ''}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-2xl font-bold text-white/20">
                        {project.number}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                          {project.category}
                        </span>
                        {project.visibilityBadge && (
                          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                            {project.visibilityBadge}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {project.title}
                    </h3>

                    {project.position && (
                      <p className="mt-1 font-mono text-xs font-semibold text-blue-300">
                        {project.position}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.shortDescription}
                    </p>

                    {/* Official Tech Icons */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white"
                        >
                          <TechIcon iconKey={tech} className="h-3.5 w-3.5" />
                          <span>{project.techLabels[tIdx] || tech}</span>
                        </span>
                      ))}
                    </div>

                    {/* Glassmorphism Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {primaryLink && (
                        <MagneticButton
                          variant="primary"
                          href={primaryLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          cursorLabel="LIVE"
                        >
                          <span>{primaryLink.label}</span>
                          <ExternalLink className="h-4 w-4" />
                        </MagneticButton>
                      )}

                      <Link
                        to={`/projects/${project.slug}`}
                        data-cursor-label="CASE"
                        className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/15"
                      >
                        <span>{primaryLink ? 'Explore Project' : 'View Case Study'}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
