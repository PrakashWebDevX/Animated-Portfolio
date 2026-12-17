import { useEffect, useRef, useState } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = !isTouch && !reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-enabled');
      return;
    }

    document.body.classList.add('custom-cursor-enabled');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor-label], [role="button"]') as HTMLElement | null;
      if (interactive) {
        setIsHovered(true);
        const label = interactive.getAttribute('data-cursor-label');
        setCursorLabel(label || null);
      } else {
        setIsHovered(false);
        setCursorLabel(null);
      }
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, isVisible]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Subtle global cursor spotlight */}
      <div
        ref={spotlightRef}
        className="fixed left-0 top-0 -ml-56 -mt-56 h-[448px] w-[448px] rounded-full transition-opacity duration-300"
        style={{
          opacity: isVisible ? 0.28 : 0,
          background:
            'radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, rgba(37, 99, 235, 0.08) 38%, transparent 70%)',
        }}
      />

      {/* Smooth trailing circular follower */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200"
        style={{
          opacity: isVisible ? 1 : 0,
          width: cursorLabel ? 78 : isHovered ? 52 : 36,
          height: cursorLabel ? 78 : isHovered ? 52 : 36,
          marginLeft: cursorLabel ? -39 : isHovered ? -26 : -18,
          marginTop: cursorLabel ? -39 : isHovered ? -26 : -18,
          borderColor: cursorLabel
            ? 'rgba(34, 211, 238, 0.9)'
            : isHovered
            ? 'rgba(34, 211, 238, 0.7)'
            : 'rgba(255, 255, 255, 0.28)',
          backgroundColor: cursorLabel
            ? 'rgba(6, 182, 212, 0.14)'
            : isHovered
            ? 'rgba(37, 99, 235, 0.08)'
            : 'transparent',
          backdropFilter: cursorLabel ? 'blur(6px)' : undefined,
          scale: isPressed ? '0.86' : '1',
        }}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Crisp center dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)] transition-opacity duration-200"
        style={{ opacity: isVisible && !cursorLabel ? 1 : 0 }}
      />
    </div>
  );
}
