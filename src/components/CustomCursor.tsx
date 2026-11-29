import { useEffect, useRef, useState } from 'react';

/**
 * Refined custom cursor for fine-pointer desktop devices.
 * Expands gently over buttons, links, and photographs.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [mode, setMode] = useState<'default' | 'interactive' | 'photo'>('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const photoEl = target?.closest('[data-cursor="photo"]');
      const interactiveEl = target?.closest('a, button, [role="button"]');

      if (photoEl) {
        setMode('photo');
        setLabel('View');
      } else if (interactiveEl) {
        setMode('interactive');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onLeave = () => {
      mouseX = -100;
      mouseY = -100;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  const ringSize =
    mode === 'photo'
      ? 'h-16 w-16 -ml-8 -mt-8 border-[#d6bfa0]/70 bg-[#0b0a0c]/55'
      : mode === 'interactive'
        ? 'h-10 w-10 -ml-5 -mt-5 border-[#c98e92]/80 bg-[#c98e92]/10'
        : 'h-7 w-7 -ml-3.5 -mt-3.5 border-[#d6bfa0]/35';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#d6bfa0] transition-opacity duration-300 ${
          mode === 'photo' ? 'opacity-0' : 'opacity-90'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-300 ease-out ${ringSize}`}
      >
        {label && (
          <span className="font-sans-ui text-[10px] tracking-[0.22em] uppercase text-[#f4efe6]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

