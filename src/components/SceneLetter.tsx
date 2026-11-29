import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { anniversaryConfig } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 2 — The Letter
 * Epistolary typography that reveals progressively as Zainab scrolls.
 */
export function SceneLetter() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const paragraphsRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const signOffRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: 28,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from(ruleRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ruleRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      paragraphsRef.current.forEach((p) => {
        if (!p) return;
        gsap.from(p, {
          y: 22,
          opacity: 0,
          duration: 0.95,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: p,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.from(signOffRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: signOffRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-letter"
      ref={sectionRef}
      aria-labelledby="letter-heading"
      className="relative mx-auto max-w-3xl px-6 py-28 sm:px-10 sm:py-40"
    >
      <div className="border-l border-[#d6bfa0]/20 pl-6 sm:pl-12">
        <h2
          id="letter-heading"
          ref={headingRef}
          className="font-display text-3xl leading-[1.15] font-normal italic tracking-[-0.02em] text-[#f4efe6] sm:text-5xl"
        >
          {anniversaryConfig.letter.heading}
        </h2>

        <div
          ref={ruleRef}
          aria-hidden="true"
          className="mt-8 mb-12 h-px w-24 bg-[#c98e92]/60"
        />

        <div className="space-y-7">
          {anniversaryConfig.letter.paragraphs.map((text, idx) => (
            <p
              key={text}
              ref={(el) => {
                paragraphsRef.current[idx] = el;
              }}
              className="font-letter max-w-[65ch] text-xl leading-[1.75] text-[#f4efe6]/90 sm:text-[1.42rem]"
            >
              {text}
            </p>
          ))}
        </div>

        <p
          ref={signOffRef}
          className="mt-14 font-display text-xl italic text-[#d6bfa0] sm:text-2xl"
        >
          {anniversaryConfig.letter.signOff}
        </p>
      </div>
    </section>
  );
}

