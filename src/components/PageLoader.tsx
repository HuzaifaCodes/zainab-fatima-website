import { useEffect, useState } from 'react';
import { anniversaryConfig } from '../config/anniversary';

interface PageLoaderProps {
  onReady: () => void;
}

/**
 * Brief, understated opening curtain that settles once fonts and layout are ready.
 */
export function PageLoader({ onReady }: PageLoaderProps) {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDelay = reduced ? 150 : 900;

    let cancelled = false;
    const start = performance.now();

    Promise.resolve(document.fonts?.ready).finally(() => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        if (cancelled) return;
        setFading(true);
        setTimeout(() => {
          if (cancelled) return;
          setDone(true);
          onReady();
        }, reduced ? 100 : 650);
      }, wait);
    });

    return () => {
      cancelled = true;
    };
  }, [onReady]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0a0c] transition-opacity duration-700 ease-out ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="h-1.5 w-1.5 rounded-full bg-[#d6bfa0] animate-ember" />
      <p className="mt-6 font-display text-sm italic tracking-[0.16em] text-[#b8afa3]">
        For {anniversaryConfig.recipientName}
      </p>
    </div>
  );
}

