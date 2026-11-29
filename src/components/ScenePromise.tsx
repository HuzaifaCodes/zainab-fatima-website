import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { anniversaryConfig } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 6 — A Promise
 * Grounded, unhurried sanctuary with a low-key atmospheric photograph backdrop.
 */
export function ScenePromise() {
  const sectionRef = useRef<HTMLElement>(null);
  const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      linesRef.current.forEach((line) => {
        if (!line) return;
        gsap.from(line, {
          y: 18,
          opacity: 0,
          duration: 1.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-promise"
      ref={sectionRef}
      aria-labelledby="promise-heading"
      className="relative overflow-hidden bg-[#131114] px-6 py-32 sm:px-10 sm:py-48"
    >
      {/* Subtle atmospheric backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={anniversaryConfig.promise.backdropImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-[0.12] saturate-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(19,17,20,0.55) 0%, #0b0a0c 85%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2
          id="promise-heading"
          className="font-display text-3xl leading-[1.2] font-normal italic tracking-[-0.02em] text-[#d6bfa0] sm:text-5xl"
        >
          {anniversaryConfig.promise.heading}
        </h2>

        <div className="mx-auto mt-14 max-w-2xl space-y-6 sm:mt-16 sm:space-y-7">
          {anniversaryConfig.promise.lines.map((line, idx) => {
            const isClosing = idx >= anniversaryConfig.promise.lines.length - 2;
            return (
              <p
                key={line}
                ref={(el) => {
                  linesRef.current[idx] = el;
                }}
                className={
                  isClosing
                    ? 'font-display pt-2 text-xl italic text-[#f4efe6] sm:text-2xl'
                    : 'font-letter text-xl leading-[1.7] text-[#f4efe6]/85 sm:text-[1.4rem]'
                }
              >
                {line}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}

