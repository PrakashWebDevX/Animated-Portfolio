import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, ExternalLink, Lightbulb, ShieldCheck } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectPreview } from '../components/ProjectPreview';
import { TechIcon } from '../components/TechIcon';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-4 pt-24 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Project Not Found</h1>
        <p className="mt-3 text-slate-400">
          The requested case study does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-200"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </main>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} | Prakash — Digital Dimension</title>
        <meta name="description" content={project.shortDescription} />
      </Helmet>

      <main className="relative z-10 mx-auto max-w-6xl bg-[#050507]/88 px-4 pb-24 pt-28 text-white sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="font-mono text-2xl font-bold text-cyan-400">{project.number}</span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-slate-300">
            {project.category}
          </span>
          {project.visibilityBadge && (
            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs text-cyan-200">
              {project.visibilityBadge}
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {project.title}
        </h1>
        {project.position && (
          <p className="mt-2 font-mono text-sm text-blue-300">{project.position}</p>
        )}
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{project.overview}</p>

        {/* Links */}
        <div className="mt-8 flex flex-wrap gap-3">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <MagneticButton
                key={link.url}
                variant={link.primary ? 'primary' : 'secondary'}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="OPEN"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-4 w-4" />
              </MagneticButton>
            ))
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-300">
              <ShieldCheck className="h-4 w-4 text-cyan-300" />
              <span>{project.visibilityBadge || 'Case Study'}</span>
            </span>
          )}
        </div>

        {/* Preview Banner */}
        <div className="mt-10 h-[300px] sm:h-[360px]">
          <ProjectPreview variant={project.previewVariant} title={project.title} />
        </div>

        {/* Problem & Solution */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-blue-300">
              Problem Statement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              {project.problemStatement}
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
              Engineering Solution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">{project.solution}</p>
          </div>
        </div>

        {/* Tech Stack, Features, Learnings */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="glass-panel rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
              Technology Stack
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {project.technologies.map((tech, idx) => (
                <div
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-white"
                >
                  <TechIcon iconKey={tech} className="h-4 w-4" />
                  <span>{project.techLabels[idx] || tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
              Main Features
            </h2>
            <ul className="mt-5 space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
              Development Learnings
            </h2>
            <ul className="mt-5 space-y-3">
              {project.learnings.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
