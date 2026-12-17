import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onNavigateSection: (sectionId: string, label?: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      if (location.pathname !== '/') return;

      let current = 'home';
      let bestTop = -Infinity;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 180 && top > bestTop) {
          bestTop = top;
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleLinkClick = (sectionId: string, label?: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId, label } });
      return;
    }
    onNavigateSection(sectionId, label);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[65] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        {/* Top ultra-thin scroll progress bar */}
        <div
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500 transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          {/* Floating Glass Brand Badge */}
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'Home')}
            data-cursor-label="HOME"
            className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0a0c14]/75 px-4 py-2 text-left backdrop-blur-xl shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-all hover:border-cyan-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span className="flex h-2.5 w-2.5 items-center justify-center">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.16em] text-white transition-colors group-hover:text-cyan-300">
              {PERSONAL_INFO.brandName}
            </span>
          </button>

          {/* Desktop Center Floating Glass Navigation Strip */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-white/15 bg-[#0a0c14]/75 p-1.5 backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.24)] xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id, item.label)}
                    className={`group relative overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-gradient-to-r from-blue-600/45 to-cyan-500/35 shadow-[0_0_20px_rgba(6,182,212,0.28)]"
                      />
                    )}
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-full block text-cyan-300 transition-transform duration-300 group-hover:-translate-y-full"
                      >
                        {item.label}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Lusion-style Floating Action Pills */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'Contact')}
              data-cursor-label="TALK"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-[#0a0c14]/85 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xl shadow-[0_12px_28px_rgba(29,78,216,0.2)] transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-blue-600/80"
            >
              <span>Let&apos;s Talk</span>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0a0b10] backdrop-blur-xl shadow-[0_12px_28px_rgba(0,0,0,0.18)] transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Cinematic Glass Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] flex items-start justify-center overflow-y-auto bg-[#050507]/95 px-6 pb-10 pt-24 backdrop-blur-2xl md:items-center"
          >
            <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-300">
                  Navigate Dimension
                </p>
                <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = location.pathname === '/' && activeSection === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.035 }}
                      >
                        <button
                          type="button"
                          onClick={() => handleLinkClick(item.id, item.label)}
                          className={`group flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all ${
                            isActive
                              ? 'border-cyan-400/50 bg-blue-600/20 text-white'
                              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white'
                          }`}
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs text-cyan-400">
                              0{idx + 1}
                            </span>
                            <span className="font-display text-2xl font-bold tracking-tight">
                              {item.label}
                            </span>
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-col justify-end md:col-span-4">
                <div className="glass-panel rounded-3xl p-6 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                    Direct Contact
                  </p>
                  <p className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="text-xs text-slate-400">{PERSONAL_INFO.email}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={PERSONAL_INFO.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400 hover:text-white"
                    >
                      GitHub
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400 hover:text-white"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.prtech}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200 hover:bg-cyan-500/20"
                    >
                      PRTECH.AI
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
