import { PERSONAL_INFO } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';

interface ProjectPreviewProps {
  variant: ProjectItem['previewVariant'];
  title: string;
}

export function ProjectPreview({ variant, title }: ProjectPreviewProps) {
  if (variant === 'prtech') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#070d1f] via-[#060913] to-[#050505] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">
            PRTECH.AI STUDIO
          </span>
          <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
        </div>
        <div className="my-auto flex flex-col items-center justify-center py-6 text-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/45 bg-white/95 p-3 shadow-[0_0_40px_rgba(37,99,235,0.35)]">
            <img
              src={PERSONAL_INFO.prtechLogoUrl}
              alt="PRTECH.AI Logo"
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>
          <p className="mt-4 font-display text-lg font-semibold text-white">{title}</p>
          <p className="mt-1 font-mono text-[11px] text-cyan-200/80">
            PLANNER → ARCHITECT → CODER → MEMORY
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['AI Agents', 'Next.js', 'Automation'].map((tag) => (
            <div
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-center font-mono text-[10px] text-slate-300"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'rpvision') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#061824] via-[#070b14] to-[#050505] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">
            CREATIVE ENGINE
          </span>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
            LIVE
          </span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-3 py-6">
          {[
            { label: 'Generate', gradient: 'from-blue-500/30 to-cyan-400/20' },
            { label: 'Remove BG', gradient: 'from-cyan-500/30 to-violet-500/20' },
            { label: 'Upscale 4x', gradient: 'from-violet-500/30 to-blue-500/20' },
          ].map((tile) => (
            <div
              key={tile.label}
              className={`flex h-28 flex-col justify-end rounded-xl border border-white/10 bg-gradient-to-br ${tile.gradient} p-3`}
            >
              <span className="font-mono text-[10px] font-semibold text-white">{tile.label}</span>
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] text-slate-400">React + Node.js Visual Pipeline</p>
      </div>
    );
  }

  if (variant === 'codex') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#120b24] via-[#090a14] to-[#050505] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-violet-300">
            RAG KNOWLEDGE ASSISTANT
          </span>
          <span className="font-mono text-[10px] text-slate-400">FastAPI + Supabase</span>
        </div>
        <div className="my-auto space-y-3 py-4">
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm border border-violet-400/30 bg-violet-500/15 px-4 py-2.5 text-xs text-violet-100">
            Query: Campus academic calendar &amp; exam regulations?
          </div>
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
            Retrieved 4 verified campus document chunks via Supabase vector search and synthesized
            grounded answer.
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
          <span>Context-Grounded Retrieval</span>
        </div>
      </div>
    );
  }

  if (variant === 'research') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#071326] via-[#060913] to-[#050505] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-300">
            LANGGRAPH MULTI-AGENT
          </span>
          <span className="font-mono text-[10px] text-slate-400">Python + RAG</span>
        </div>
        <div className="my-auto flex items-center justify-between gap-2 py-6">
          {['Planner', 'Researcher', 'RAG Store', 'Synthesizer'].map((node, i) => (
            <div key={node} className="flex flex-1 items-center">
              <div className="w-full rounded-xl border border-blue-400/30 bg-blue-500/10 px-2 py-3 text-center">
                <p className="font-mono text-[10px] font-semibold text-blue-200">{node}</p>
              </div>
              {i < 3 && <span className="px-1 text-cyan-400">→</span>}
            </div>
          ))}
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          Stateful Autonomous Business Intelligence Graph
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#061820] via-[#070a12] to-[#050505] p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-300">
          REAL-TIME MESSAGING UI
        </span>
        <span className="font-mono text-[10px] text-emerald-300">Low Latency</span>
      </div>
      <div className="my-auto space-y-2.5 py-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          <div className="flex-1">
            <div className="h-2 w-24 rounded bg-white/25" />
            <div className="mt-1.5 h-1.5 w-40 rounded bg-white/10" />
          </div>
        </div>
        <div className="ml-6 flex items-center gap-2.5 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-2.5">
          <div className="flex-1">
            <div className="h-2 w-28 rounded bg-cyan-200/40" />
            <div className="mt-1.5 h-1.5 w-36 rounded bg-cyan-200/20" />
          </div>
        </div>
      </div>
      <p className="font-mono text-[11px] text-slate-400">Streamlined React Chat Interface</p>
    </div>
  );
}
