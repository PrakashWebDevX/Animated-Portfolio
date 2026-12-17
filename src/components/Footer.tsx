import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'GitHub', href: PERSONAL_INFO.socials.github, external: true },
    { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin, external: true },
    { label: 'PRTECH.AI', href: PERSONAL_INFO.socials.prtech, external: true },
    { label: 'Instagram', href: PERSONAL_INFO.socials.instagram, external: true },
    { label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, external: false },
  ];

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#040406]/96 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand + Interactive 3D-Styled Orb */}
          <div className="flex items-center gap-4">
            <div
              className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-600/20 to-cyan-500/10 shadow-[0_0_24px_rgba(6,182,212,0.2)] transition-transform duration-500 hover:rotate-45"
              aria-hidden="true"
            >
              <span className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
            </div>
            <div>
              <p className="font-display text-lg font-bold tracking-[0.14em] text-white">
                {PERSONAL_INFO.brandName}
              </p>
              <p className="text-xs text-slate-400">
                {PERSONAL_INFO.roleTitle}. Building intelligent digital experiences.
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-5">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            data-cursor-label="TOP"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:-translate-y-0.5"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
          </button>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {currentYear} Prakash Annadurai. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            PRAKASH — DIGITAL DIMENSION
          </p>
        </div>
      </div>
    </footer>
  );
}
