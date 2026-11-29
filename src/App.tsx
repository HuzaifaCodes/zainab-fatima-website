import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AtmosphereOverlay } from './components/AtmosphereOverlay';
import { CustomCursor } from './components/CustomCursor';
import { PageLoader } from './components/PageLoader';
import { ProgressAndAudio } from './components/ProgressAndAudio';
import { SceneOpening } from './components/SceneOpening';
import { SceneLetter } from './components/SceneLetter';
import { SceneMemories } from './components/SceneMemories';
import { SceneLittleThings } from './components/SceneLittleThings';
import { SceneTimeline } from './components/SceneTimeline';
import { ScenePromise } from './components/ScenePromise';
import { SceneFinalSurprise } from './components/SceneFinalSurprise';
import { anniversaryConfig } from './config/anniversary';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.title = anniversaryConfig.pageTitle;
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  const handleEnter = useCallback(() => {
    setEntered(true);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const target = document.getElementById('scene-letter');
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0a0c] text-[#f4efe6]">
      <PageLoader onReady={handleReady} />
      <AtmosphereOverlay />
      <CustomCursor />
      <ProgressAndAudio entered={entered} />

      <main>
        <SceneOpening ready={ready} entered={entered} onEnter={handleEnter} />

        <div
          className={`transition-opacity duration-1000 ease-out ${
            entered ? 'opacity-100' : 'opacity-95'
          }`}
        >
          <SceneLetter />
          <SceneMemories />
          <SceneLittleThings />
          <SceneTimeline />
          <ScenePromise />
          <SceneFinalSurprise />
        </div>
      </main>
    </div>
  );
}

export default App;

