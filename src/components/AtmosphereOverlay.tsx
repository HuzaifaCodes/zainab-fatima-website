import { useEffect, useRef } from 'react';

/**
 * Renders subtle 35mm film grain (from an offscreen noise canvas)
 * and delicate floating dust motes. Automatically disabled under
 * prefers-reduced-motion.
 */
export function AtmosphereOverlay() {
  const grainRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const grainEl = grainRef.current;
    if (!grainEl) return;

    // Generate a 128x128 monochrome noise tile once
    const tile = document.createElement('canvas');
    tile.width = 128;
    tile.height = 128;
    const ctx = tile.getContext('2d');
    if (ctx) {
      const img = ctx.createImageData(128, 128);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.floor(Math.random() * 255);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 18;
      }
      ctx.putImageData(img, 0, 0);
      grainEl.style.backgroundImage = `url(${tile.toDataURL('image/png')})`;
    }
  }, []);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 768 ? 18 : 34;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -Math.random() * 0.22 - 0.05,
      alpha: Math.random() * 0.35 + 0.08,
      warm: Math.random() > 0.45,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(214, 191, 160, ${p.alpha})`
          : `rgba(201, 142, 146, ${p.alpha * 0.85})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={particlesRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-80"
      />
      <div
        ref={grainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 opacity-50 mix-blend-overlay"
        style={{ backgroundRepeat: 'repeat' }}
      />
    </>
  );
}

