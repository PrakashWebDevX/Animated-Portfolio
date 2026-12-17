import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  mode?: 'chars' | 'words' | 'lines';
  effect?: 'mask' | 'blur' | 'letter-spacing';
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  immediate?: boolean;
  scrub?: boolean;
}

export function SplitText({
  text,
  as: Tag = 'div',
  mode = 'words',
  effect = 'mask',
  className = '',
  stagger = 0.04,
  duration = 0.85,
  delay = 0,
  immediate = false,
  scrub = false,
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const lines = text.split('\n');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const targets = el.querySelectorAll<HTMLElement>('.split-token');
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars =
        effect === 'blur'
          ? {
              opacity: 0,
              yPercent: 45,
              filter: 'blur(12px)',
            }
          : effect === 'letter-spacing'
          ? {
              opacity: 0,
              yPercent: 60,
              letterSpacing: '0.14em',
            }
          : {
              opacity: 0,
              yPercent: 112,
              rotateX: 12,
            };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        filter: 'blur(0px)',
        letterSpacing: 'inherit',
        duration,
        delay,
        stagger,
        ease: 'power4.out',
        clearProps: 'transform,filter',
      };

      if (immediate) {
        gsap.fromTo(targets, fromVars, toVars);
      } else {
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: scrub ? 'top 35%' : undefined,
            scrub: scrub ? 0.6 : false,
            once: !scrub,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [delay, duration, effect, immediate, reducedMotion, scrub, stagger, text]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text.replace(/\n/g, ' ')}
    >
      {lines.map((line, lineIndex) => {
        if (mode === 'lines') {
          return (
            <span key={lineIndex} className="block overflow-hidden py-[0.04em]">
              <span className="split-token inline-block will-change-transform" aria-hidden="true">
                {line}
              </span>
            </span>
          );
        }

        const words = line.split(' ');
        return (
          <span key={lineIndex} className="block">
            {words.map((word, wordIdx) => {
              if (mode === 'chars') {
                return (
                  <span
                    key={`${lineIndex}-${wordIdx}`}
                    className="inline-flex overflow-hidden py-[0.04em] mr-[0.26em] last:mr-0"
                    aria-hidden="true"
                  >
                    {word.split('').map((char, charIdx) => (
                      <span
                        key={charIdx}
                        className="split-token inline-block will-change-transform"
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                );
              }

              return (
                <span
                  key={`${lineIndex}-${wordIdx}`}
                  className="inline-block overflow-hidden py-[0.04em] mr-[0.26em] last:mr-0"
                  aria-hidden="true"
                >
                  <span className="split-token inline-block will-change-transform">
                    {word}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
