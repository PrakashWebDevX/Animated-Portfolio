import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { JourneySection } from '../components/JourneySection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { AgencySection } from '../components/AgencySection';
import { LearningSection } from '../components/LearningSection';
import { ResumeSection } from '../components/ResumeSection';
import { ContactSection } from '../components/ContactSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigateSection: (sectionId: string, label?: string) => void;
}

export function HomePage({ onNavigateSection }: HomePageProps) {
  const reducedMotion = usePrefersReducedMotion();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { scrollTo?: string; label?: string } | null;
    if (state?.scrollTo) {
      const targetId = state.scrollTo;
      const label = state.label;
      window.setTimeout(() => {
        onNavigateSection(targetId, label);
      }, 120);
    }
  }, [location.state, onNavigateSection]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Standard section block reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Staggered grid items (Skills, Focus areas, etc.)
      gsap.utils.toArray<HTMLElement>('.gsap-stagger-grid').forEach((grid) => {
        const items = grid.querySelectorAll<HTMLElement>('.gsap-stagger-item');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 22, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Subtle portrait parallax in About
      const aboutPortrait = document.querySelector<HTMLElement>('.gsap-parallax-portrait');
      if (aboutPortrait) {
        gsap.fromTo(
          aboutPortrait,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      // Journey timeline vertical progress line
      const timelineLine = document.querySelector('.timeline-progress-line');
      if (timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#journey',
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <Helmet>
        <title>Prakash | Independent AI Agent Developer</title>
        <meta
          name="description"
          content="Explore Prakash's portfolio, AI agent development projects, full-stack engineering, technical skills, and PRTECH.AI."
        />
      </Helmet>

      <main className="relative z-10 overflow-x-hidden">
        <HeroSection onNavigateSection={onNavigateSection} />
        <AboutSection />
        <JourneySection />
        <SkillsSection />
        <ProjectsSection />
        <AgencySection />
        <LearningSection />
        <ResumeSection />
        <ContactSection />
      </main>
    </>
  );
}
