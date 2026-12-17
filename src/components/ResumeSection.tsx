import { Download, Eye, FileText, GraduationCap, Briefcase, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative z-10 bg-[#050507]/60 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal glass-panel relative overflow-hidden rounded-[2.25rem] p-8 sm:p-12 lg:p-14">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_70%)] blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                <FileText className="h-3.5 w-3.5" />
                <span>07 / Curriculum Vitae</span>
              </div>

              <SplitText
                text="MY JOURNEY, ON PAPER."
                as="h2"
                mode="words"
                effect="mask"
                className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
              />

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Explore my education, technical skills, internships, projects, and development
                experience.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="primary"
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  cursorLabel="PDF"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume PDF</span>
                </MagneticButton>

                <MagneticButton
                  variant="secondary"
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  cursorLabel="VIEW"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Resume</span>
                </MagneticButton>
              </div>
            </div>

            {/* Verified Resume Visual Document Card (never blank in any browser/webview) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#090d1a] text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-cyan-400" />
                    <span className="font-mono text-xs font-semibold text-white">
                      {PERSONAL_INFO.resumeFileName}
                    </span>
                  </div>
                  <a
                    href={PERSONAL_INFO.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-cyan-300 hover:underline"
                  >
                    Open Full PDF
                  </a>
                </div>

                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">PRAKASH A</h3>
                      <p className="font-mono text-[11px] text-cyan-300">
                        AI AND AGENTIC ENGINEERING
                      </p>
                    </div>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200">
                      PDF Ready
                    </span>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <div>
                        <p className="font-semibold text-white">
                          RVS Technical Campus — Coimbatore
                        </p>
                        <p className="text-slate-400">B.Tech in AI and Data Science</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <div>
                        <p className="font-semibold text-white">
                          Intern Software Developer &amp; Junior IoT Developer
                        </p>
                        <p className="text-slate-400">
                          AI Voice Assistant, Image Gen Platform, GitHub AI SaaS
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                      <div>
                        <p className="font-semibold text-white">Core Stack</p>
                        <p className="text-slate-400">
                          Python, JavaScript, Machine Learning, AI Agent, Automation, React, Git
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider mx-auto mt-24 max-w-7xl opacity-50" />
    </section>
  );
}
