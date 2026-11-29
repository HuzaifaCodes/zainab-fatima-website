import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 5 — Our Story Is Still Being Written
 * Interactive glowing-line journey connecting real milestones.
 */
export function SceneTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowLineRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeId, setActiveId] = useState<string>(
    anniversaryConfig.timeline.entries[0]?.id ?? ''
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (glowLineRef.current) {
        gsap.fromTo(
          glowLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        );
      }

      nodesRef.current.forEach((node) => {
        if (!node) return;
        gsap.from(node, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 84%',
            once: true,
            onEnter: () => {
              const id = node.getAttribute('data-entry-id');
              if (id) setActiveId(id);
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-timeline"
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      className="relative mx-auto max-w-4xl px-6 py-28 sm:px-10 sm:py-44"
    >
      <h2
        id="timeline-heading"
        className="font-display mb-20 max-w-2xl text-3xl leading-[1.15] font-normal tracking-[-0.02em] text-[#f4efe6] sm:mb-28 sm:text-5xl"
      >
        {anniversaryConfig.timeline.heading}
      </h2>

      <div className="relative pl-8 sm:pl-14">
        {/* Base hairline */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-[#d6bfa0]/15 sm:left-[11px]"
        />

        {/* Animated glowing progress beam */}
        <div
          ref={glowLineRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#d6bfa0] via-[#c98e92] to-[#d6bfa0] shadow-[0_0_12px_rgba(214,191,160,0.65)] sm:left-[11px]"
        />

        <div className="space-y-14 sm:space-y-20">
          {anniversaryConfig.timeline.entries.map((entry, idx) => {
            const isActive = activeId === entry.id;
            return (
              <button
                key={entry.id}
                ref={(el) => {
                  nodesRef.current[idx] = el;
                }}
                type="button"
                data-entry-id={entry.id}
                onClick={() => setActiveId(entry.id)}
                className="group relative block w-full text-left focus-visible:outline-offset-8"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-8 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-500 sm:-left-14 sm:h-6 sm:w-6 ${
                    isActive
                      ? 'border-[#d6bfa0] bg-[#131114] shadow-[0_0_18px_rgba(214,191,160,0.6)]'
                      : 'border-[#d6bfa0]/35 bg-[#0b0a0c] group-hover:border-[#c98e92]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                      isActive
                        ? 'bg-[#f4efe6]'
                        : 'bg-[#d6bfa0]/45 group-hover:bg-[#c98e92]'
                    }`}
                  />
                </span>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-sans-ui text-xs font-medium tracking-[0.2em] text-[#d6bfa0] uppercase">
                    {entry.date}
                  </span>
                  {entry.location && (
                    <span className="inline-flex items-center gap-1.5 font-sans-ui text-xs text-[#c98e92]">
                      <MapPin className="h-3 w-3" />
                      {entry.location}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-2.5 font-display text-2xl font-normal leading-[1.25] tracking-[-0.015em] transition-colors duration-300 sm:text-3xl ${
                    isActive
                      ? 'text-[#f4efe6]'
                      : 'text-[#f4efe6]/75 group-hover:text-[#f4efe6]'
                  }`}
                >
                  {entry.title}
                </h3>

                <p
                  className={`mt-3 max-w-[60ch] font-letter text-lg leading-[1.7] transition-colors duration-300 sm:text-xl ${
                    isActive ? 'text-[#b8afa3]' : 'text-[#7b7268]'
                  }`}
                >
                  {entry.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

