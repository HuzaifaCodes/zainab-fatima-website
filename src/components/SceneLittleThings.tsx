import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { anniversaryConfig } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 4 — The Little Things
 * Six spacious, staggered typographic statements with generous whitespace.
 */
export function SceneLittleThings() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el) => {
        if (!el) return;
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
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
      id="scene-little-things"
      ref={sectionRef}
      aria-labelledby="little-things-heading"
      className="relative mx-auto max-w-5xl px-6 py-28 sm:px-10 sm:py-44"
    >
      <h2
        id="little-things-heading"
        className="font-display mb-20 max-w-xl text-3xl leading-[1.15] font-normal italic tracking-[-0.02em] text-[#d6bfa0] sm:mb-28 sm:text-5xl"
      >
        {anniversaryConfig.littleThings.heading}
      </h2>

      <div className="space-y-16 sm:space-y-24">
        {anniversaryConfig.littleThings.statements.map((statement, index) => {
          const alignRight = index % 2 === 1;
          return (
            <div
              key={statement}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className={`flex ${alignRight ? 'sm:justify-end' : 'sm:justify-start'}`}
            >
              <p className="font-display max-w-xl text-2xl leading-[1.35] font-normal tracking-[-0.015em] text-[#f4efe6] sm:text-3xl">
                {statement}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

