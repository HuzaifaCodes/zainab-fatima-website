import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { anniversaryConfig, type MemoryItem } from '../config/anniversary';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 3 — Six Photographs, Six Memories
 * Six distinct editorial photographic compositions rather than a uniform card grid.
 * Includes an intimate keyboard-accessible lightbox on click.
 */
export function SceneMemories() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const [activePhoto, setActivePhoto] = useState<MemoryItem | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      itemsRef.current.forEach((article) => {
        if (!article) return;

        const frame = article.querySelector('[data-memory-frame]');
        const copy = article.querySelector('[data-memory-copy]');
        const img = article.querySelector('[data-memory-img]');

        if (frame) {
          gsap.from(frame, {
            clipPath: 'inset(8% 0% 8% 0%)',
            opacity: 0,
            y: 36,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: article,
              start: 'top 80%',
              once: true,
            },
          });
        }

        if (copy) {
          gsap.from(copy, {
            y: 24,
            opacity: 0,
            duration: 0.95,
            delay: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: article,
              start: 'top 78%',
              once: true,
            },
          });
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.06 },
            {
              yPercent: 4,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: article,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePhoto]);

  return (
    <section
      id="scene-memories"
      ref={sectionRef}
      aria-labelledby="memories-heading"
      className="relative py-24 sm:py-36"
    >
      <div className="mx-auto mb-20 max-w-6xl px-6 sm:mb-28 sm:px-10">
        <h2
          id="memories-heading"
          className="font-display max-w-2xl text-3xl leading-[1.12] font-normal tracking-[-0.02em] text-[#f4efe6] sm:text-5xl"
        >
          {anniversaryConfig.memoriesSectionTitle}
        </h2>
      </div>

      <div className="space-y-32 sm:space-y-48">
        {anniversaryConfig.memories.map((memory, idx) => (
          <article
            key={memory.id}
            ref={(el) => {
              itemsRef.current[idx] = el;
            }}
            className="relative"
          >
            <MemoryComposition memory={memory} onOpen={setActivePhoto} />
          </article>
        ))}
      </div>

      {/* Lightbox modal for close-up viewing */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0a0c]/95 p-4 sm:p-10"
          onClick={() => setActivePhoto(null)}
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photograph"
            className="absolute top-5 right-5 z-10 rounded-full border border-[#d6bfa0]/30 bg-[#131114] p-2.5 text-[#f4efe6] transition-colors hover:border-[#d6bfa0] hover:text-[#d6bfa0]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[90dvh] max-w-5xl flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="max-h-[74dvh] w-auto rounded-sm object-contain shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            />
            <div className="max-w-xl text-center">
              <p className="font-sans-ui text-xs tracking-[0.22em] text-[#d6bfa0] tabular-nums">
                {activePhoto.number} — {activePhoto.title}
              </p>
              <p className="mt-2 font-letter text-lg italic text-[#b8afa3]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

interface MemoryCompositionProps {
  memory: MemoryItem;
  onOpen: (memory: MemoryItem) => void;
}

function MemoryIndex({ memory }: { memory: MemoryItem }) {
  return (
    <span className="font-sans-ui inline-block text-xs font-medium tracking-[0.24em] text-[#d6bfa0] tabular-nums">
      {memory.number}
    </span>
  );
}

function MemoryComposition({ memory, onOpen }: MemoryCompositionProps) {
  switch (memory.layout) {
    // 01 — Full-bleed widescreen cinematic frame
    case 'cinematic-bleed':
      return (
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <button
            type="button"
            data-cursor="photo"
            data-memory-frame
            onClick={() => onOpen(memory)}
            className="group relative block w-full overflow-hidden bg-[#131114] text-left"
          >
            <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
              <img
                data-memory-img
                src={memory.image}
                alt={memory.alt}
                loading="lazy"
                className="photo-film h-full w-full object-cover object-[center_35%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a0c] via-[#0b0a0c]/20 to-transparent"
            />
          </button>

          <div
            data-memory-copy
            className="mt-8 grid gap-6 border-t border-[#d6bfa0]/15 pt-6 sm:grid-cols-12 sm:items-baseline"
          >
            <div className="sm:col-span-5">
              <MemoryIndex memory={memory} />
              <h3 className="mt-2 font-display text-2xl font-normal tracking-[-0.015em] text-[#f4efe6] sm:text-4xl">
                {memory.title}
              </h3>
            </div>
            <p className="font-letter max-w-[55ch] text-lg leading-[1.7] text-[#b8afa3] sm:col-span-7 sm:text-xl">
              {memory.caption}
            </p>
          </div>
        </div>
      );

    // 02 — Asymmetric editorial folio (copy left, large frame right)
    case 'asymmetric-folio':
      return (
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:grid-cols-12 sm:gap-14 sm:px-10">
          <div data-memory-copy className="order-2 sm:order-1 sm:col-span-5">
            <MemoryIndex memory={memory} />
            <h3 className="mt-3 font-display text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-[#f4efe6] sm:text-4xl">
              {memory.title}
            </h3>
            <div
              aria-hidden="true"
              className="my-6 h-px w-14 bg-[#c98e92]/60"
            />
            <p className="font-letter text-lg leading-[1.75] text-[#b8afa3] sm:text-xl">
              {memory.caption}
            </p>
          </div>

          <button
            type="button"
            data-cursor="photo"
            data-memory-frame
            onClick={() => onOpen(memory)}
            className="order-1 block overflow-hidden bg-[#131114] sm:order-2 sm:col-span-7"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                data-memory-img
                src={memory.image}
                alt={memory.alt}
                loading="lazy"
                className="photo-film h-full w-full object-cover object-center"
              />
            </div>
          </button>
        </div>
      );

    // 03 — Polaroid-inspired tactile archival print
    case 'polaroid-study':
      return (
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="flex flex-col items-center">
            <button
              type="button"
              data-cursor="photo"
              data-memory-frame
              onClick={() => onOpen(memory)}
              className="group relative w-full max-w-2xl -rotate-1 bg-[#1b171b] p-3.5 pb-12 shadow-[0_28px_70px_rgba(0,0,0,0.65)] ring-1 ring-[#d6bfa0]/15 transition-transform duration-700 hover:rotate-0 sm:p-5 sm:pb-16"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0b0a0c]">
                <img
                  data-memory-img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                  className="photo-film h-full w-full object-cover object-center"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between px-1 text-left">
                <span className="font-display text-lg italic text-[#f4efe6] sm:text-2xl">
                  {memory.title}
                </span>
                <MemoryIndex memory={memory} />
              </div>
            </button>

            <p
              data-memory-copy
              className="mt-10 max-w-[52ch] text-center font-letter text-lg leading-[1.75] text-[#b8afa3] sm:text-xl"
            >
              {memory.caption}
            </p>
          </div>
        </div>
      );

    // 04 — Layered portrait with warm champagne depth frame
    case 'diptych-offset':
      return (
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:grid-cols-12 sm:px-10">
          <div className="relative sm:col-span-6 sm:col-start-2">
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 hidden h-full w-full border border-[#d6bfa0]/20 sm:block"
            />
            <button
              type="button"
              data-cursor="photo"
              data-memory-frame
              onClick={() => onOpen(memory)}
              className="relative block w-full overflow-hidden bg-[#131114]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  data-memory-img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                  className="photo-film h-full w-full object-cover object-center"
                />
              </div>
            </button>
          </div>

          <div data-memory-copy className="sm:col-span-4 sm:col-start-9">
            <MemoryIndex memory={memory} />
            <h3 className="mt-3 font-display text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-[#f4efe6] sm:text-4xl">
              {memory.title}
            </h3>
            <p className="mt-6 font-letter text-lg leading-[1.75] text-[#b8afa3] sm:text-xl">
              {memory.caption}
            </p>
          </div>
        </div>
      );

    // 05 — Centered tall atelier portrait with soft night glow
    case 'portrait-atelier':
      return (
        <div className="relative mx-auto max-w-5xl px-6 text-center sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(214,191,160,0.18) 0%, rgba(11,10,12,0) 70%)',
            }}
          />

          <button
            type="button"
            data-cursor="photo"
            data-memory-frame
            onClick={() => onOpen(memory)}
            className="relative mx-auto block w-full max-w-md overflow-hidden bg-[#131114] shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                data-memory-img
                src={memory.image}
                alt={memory.alt}
                loading="lazy"
                className="photo-film h-full w-full object-cover object-center"
              />
            </div>
          </button>

          <div data-memory-copy className="mx-auto mt-10 max-w-xl">
            <MemoryIndex memory={memory} />
            <h3 className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-[#f4efe6] sm:text-4xl">
              {memory.title}
            </h3>
            <p className="mt-5 font-letter text-lg leading-[1.75] text-[#b8afa3] sm:text-xl">
              {memory.caption}
            </p>
          </div>
        </div>
      );

    // 06 — Closing open-journal two-page spread with center gutter
    case 'horizon-spread':
      return (
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid items-stretch border-y border-[#d6bfa0]/15 bg-[#131114]/60 md:grid-cols-12">
            <button
              type="button"
              data-cursor="photo"
              data-memory-frame
              onClick={() => onOpen(memory)}
              className="block overflow-hidden bg-[#0b0a0c] md:col-span-6"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  data-memory-img
                  src={memory.image}
                  alt={memory.alt}
                  loading="lazy"
                  className="photo-film h-full w-full object-cover object-center"
                />
              </div>
            </button>

            <div
              data-memory-copy
              className="flex flex-col justify-between p-8 md:col-span-6 md:border-l md:border-[#d6bfa0]/15 md:p-14"
            >
              <div>
                <MemoryIndex memory={memory} />
                <h3 className="mt-4 font-display text-3xl font-normal leading-[1.15] tracking-[-0.02em] text-[#f4efe6] sm:text-5xl">
                  {memory.title}
                </h3>
              </div>

              <div className="mt-10 md:mt-0">
                <div
                  aria-hidden="true"
                  className="mb-6 h-px w-12 bg-[#c98e92]/60"
                />
                <p className="font-letter text-xl leading-[1.75] text-[#f4efe6]/85">
                  {memory.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

