import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [prototypeStatus, setPrototypeStatus] = useState<'idle' | 'ready'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = (data: ContactFormValues) => {
    setPrototypeStatus('ready');
    const mailtoSubject = encodeURIComponent(data.subject || 'Portfolio Inquiry');
    const mailtoBody = encodeURIComponent(
      `Hi Prakash,\n\nName: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    reset();
  };

  const socialLinks = [
    { label: 'GitHub', url: PERSONAL_INFO.socials.github },
    { label: 'LinkedIn', url: PERSONAL_INFO.socials.linkedin },
    { label: 'PRTECH.AI', url: PERSONAL_INFO.socials.prtech },
    { label: 'Instagram', url: PERSONAL_INFO.socials.instagram },
    { label: 'X', url: PERSONAL_INFO.socials.x },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#050507]/60 py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>08 / Connect</span>
          </div>
          <SplitText
            text={"LET'S CREATE\nSOMETHING INTELLIGENT."}
            as="h2"
            mode="words"
            effect="mask"
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          />
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Have an idea, a project, or an opportunity? Let&apos;s connect and build something
            meaningful.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Email & Verified Socials */}
          <div className="gsap-reveal lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Direct Email
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="mt-3 flex items-center gap-2.5 font-display text-lg font-bold text-white transition-colors hover:text-cyan-300 break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-cyan-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>

              <div className="mt-5">
                <MagneticButton
                  variant="secondary"
                  onClick={handleCopyEmail}
                  cursorLabel="COPY"
                  className="w-full sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Verified Profiles
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="OPEN"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/15"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Validated Contact Form (Frontend Prototype -> Mailto) */}
          <div className="gsap-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
                <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-amber-200">
                  Frontend Prototype • Opens Mail Client
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register('name', { required: 'Please enter your name' })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080a10] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register('email', {
                      required: 'Please enter your email',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080a10] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="AI Agent project, Full-Stack role, or collaboration"
                  {...register('subject', { required: 'Please add a subject' })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080a10] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about what you're building..."
                  {...register('message', {
                    required: 'Please enter a message',
                    minLength: { value: 10, message: 'Message should be at least 10 characters' },
                  })}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#080a10] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {prototypeStatus === 'ready' && (
                <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-3 text-xs text-cyan-200">
                  Draft prepared! Your default email client has been triggered to send to{' '}
                  <strong>{PERSONAL_INFO.email}</strong>.
                </div>
              )}

              <div className="pt-2">
                <MagneticButton type="submit" variant="primary" cursorLabel="SEND">
                  <span>Compose Email</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
