import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversary';

interface SceneOpeningProps {
  ready: boolean;
  entered: boolean;
  onEnter: () => void;
}

/**
 * Scene 1 — The Opening
 * Minimal midnight canvas, a single breathing point of light,
 * staggered poetic lines, and the entry button.
 */
export function SceneOpening({ ready, entered, onEnter }: SceneOpeningProps) {
  const containerRef = useRef<HTMLElement>(null);
  const emberRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ready) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        emberRef.current,
        { scale: 0.4, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4 }
      );

      linesRef.current.forEach((line, index) => {
        if (!line) return;
        tl.fromTo(
          line,
          { y: 18, opacity: 0, filter: 'blur(4px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.05 },
          index === 0 ? '+=0.2' : '+=0.45'
        );
      });

      tl.fromTo(
        ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        '+=0.35'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={containerRef}
      aria-label="Opening"
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* Subtle warm radial glow behind the ember */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(214,191,160,0.14) 0%, rgba(201,142,146,0.06) 38%, rgba(11,10,12,0) 70%)',
        }}
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        {/* Glowing point of light */}
        <div
          ref={emberRef}
          aria-hidden="true"
          className="mb-12 flex items-center justify-center"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ember absolute inline-flex h-full w-full rounded-full bg-[#d6bfa0] opacity-75 blur-[3px]" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#f4efe6] shadow-[0_0_24px_rgba(214,191,160,0.9)]" />
          </span>
        </div>

        <div className="space-y-6 sm:space-y-7">
          {anniversaryConfig.opening.lines.map((line, i) => {
            const isFinalLine = i === anniversaryConfig.opening.lines.length - 1;
            return (
              <p
                key={line}
                ref={(el) => {
                  linesRef.current[i] = el;
                }}
                className={
                  isFinalLine
                    ? 'font-display text-2xl italic tracking-[-0.01em] text-[#d6bfa0] sm:text-4xl'
                    : i === 0
                      ? 'font-display text-2xl leading-[1.3] tracking-[-0.02em] text-[#f4efe6] sm:text-4xl'
                      : 'font-letter text-xl italic text-[#b8afa3] sm:text-2xl'
                }
              >
                {line}
              </p>
            );
          })}
        </div>

        <div className="mt-14">
          <button
            ref={ctaRef}
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-3 border border-[#d6bfa0]/35 bg-[#131114]/70 px-7 py-3.5 font-sans-ui text-xs font-medium tracking-[0.22em] text-[#f4efe6] uppercase transition-all duration-500 hover:border-[#d6bfa0] hover:bg-[#d6bfa0]/10"
          >
            <span>{anniversaryConfig.opening.enterButtonLabel}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#d6bfa0] transition-transform duration-500 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {entered && (
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#7b7268]"
        >
          <span className="block h-8 w-px bg-gradient-to-b from-[#d6bfa0]/40 to-transparent" />
        </div>
      )}
    </section>
  );
}

