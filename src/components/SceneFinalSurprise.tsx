import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 7 — The Final Surprise
 * Emotional climax with the interactive [ ONE LAST THING... ] reveal.
 */
export function SceneFinalSurprise() {
  const sectionRef = useRef<HTMLElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const secretRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(blockRef.current, {
        y: 28,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: blockRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!revealed || !secretRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        secretRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, ease: 'power3.out' }
      );
    }, secretRef);

    return () => ctx.revert();
  }, [revealed]);

  return (
    <section
      id="scene-final"
      ref={sectionRef}
      aria-labelledby="final-heading"
      className="relative flex min-h-[92dvh] flex-col items-center justify-center overflow-hidden px-6 py-32 text-center sm:px-10 sm:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(201,142,146,0.16) 0%, rgba(214,191,160,0.06) 45%, rgba(11,10,12,0) 72%)',
        }}
      />

      <div ref={blockRef} className="relative z-10 mx-auto max-w-2xl">
        <div className="space-y-2.5">
          {anniversaryConfig.finalSurprise.leadLines.map((line) => (
            <p
              key={line}
              className="font-letter text-xl italic text-[#b8afa3] sm:text-2xl"
            >
              {line}
            </p>
          ))}
        </div>

        <h2
          id="final-heading"
          className="mt-12 font-display text-4xl leading-[1.15] font-normal tracking-[-0.02em] text-[#f4efe6] sm:text-6xl"
        >
          {anniversaryConfig.finalSurprise.anniversaryMessage}
        </h2>

        <div className="mt-8 space-y-2">
          {anniversaryConfig.finalSurprise.closingSubcopy.map((line) => (
            <p
              key={line}
              className="font-letter text-lg text-[#b8afa3] sm:text-xl"
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-14">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="group inline-flex items-center gap-3 border border-[#c98e92]/50 bg-[#131114]/80 px-8 py-4 font-sans-ui text-xs font-medium tracking-[0.22em] text-[#f4efe6] uppercase transition-all duration-500 hover:border-[#d6bfa0] hover:bg-[#d6bfa0]/10"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#c98e92] transition-colors group-hover:text-[#d6bfa0]" />
              <span>{anniversaryConfig.finalSurprise.buttonLabel}</span>
            </button>
          ) : (
            <div
              ref={secretRef}
              className="mx-auto mt-4 max-w-xl border-t border-[#d6bfa0]/25 pt-12"
            >
              <div className="space-y-5">
                {anniversaryConfig.finalSurprise.hiddenMessage.map((line, i) => {
                  const isLove =
                    i ===
                    anniversaryConfig.finalSurprise.hiddenMessage.length - 1;
                  return (
                    <p
                      key={line}
                      className={
                        isLove
                          ? 'font-display pt-2 text-3xl italic text-[#c98e92] sm:text-4xl'
                          : 'font-letter text-xl leading-[1.75] text-[#f4efe6] sm:text-2xl'
                      }
                    >
                      {line}
                    </p>
                  );
                })}
              </div>

              <p className="mt-12 font-sans-ui text-xs tracking-[0.22em] text-[#d6bfa0] uppercase">
                {anniversaryConfig.finalSurprise.finalSignOff}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

