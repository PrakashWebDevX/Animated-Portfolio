import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SectionTransitionOverlay } from './components/SectionTransitionOverlay';
import { RocketLaunchIntro } from './components/RocketLaunchIntro';
import { HomePage } from './pages/HomePage';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';

const LiquidWaterBackground = lazy(() =>
  import('./components/LiquidWaterBackground').then((m) => ({
    default: m.LiquidWaterBackground,
  }))
);

const BluePipeUniverse3D = lazy(() =>
  import('./components/BluePipeUniverse3D').then((m) => ({ default: m.BluePipeUniverse3D }))
);

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const lenisRef = useRef<Lenis | null>(null);
  const pendingTargetRef = useRef<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [introFinished, setIntroFinished] = useState(false);
  const [transitionState, setTransitionState] = useState({
    key: 0,
    label: '',
  });

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToSectionImmediate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { immediate: true, offset: -12 });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string, label?: string) => {
      if (reducedMotion) {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'auto' });
        return;
      }

      pendingTargetRef.current = sectionId;
      setTransitionState((prev) => ({
        key: prev.key + 1,
        label: label || sectionId,
      }));
    },
    [reducedMotion]
  );

  const handleTransitionMidpoint = useCallback(() => {
    if (pendingTargetRef.current) {
      scrollToSectionImmediate(pendingTargetRef.current);
    }
  }, [scrollToSectionImmediate]);

  const handleTransitionComplete = useCallback(() => {
    pendingTargetRef.current = null;
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050507] text-white noise-overlay">
      {!introFinished && <RocketLaunchIntro onComplete={() => setIntroFinished(true)} />}

      {/* GPU Navier-Stokes Liquid Water Simulation Background (z-0) */}
      <Suspense fallback={null}>
        <LiquidWaterBackground />
      </Suspense>

      {/* Persistent Single-Context WebGL Blue 3D Pipe Universe (z-[1]) */}
      <Suspense fallback={null}>
        <BluePipeUniverse3D />
      </Suspense>

      <CustomCursor />
      <SectionTransitionOverlay
        transitionKey={transitionState.key}
        targetLabel={transitionState.label}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />

      <Navbar onNavigateSection={handleNavigateSection} />

      <Suspense
        fallback={
          <div className="relative z-10 flex min-h-screen items-center justify-center bg-[#050507]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage onNavigateSection={handleNavigateSection} />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </Suspense>

      <Footer onBackToTop={handleBackToTop} />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </HelmetProvider>
  );
}
