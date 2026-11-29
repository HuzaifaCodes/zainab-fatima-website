import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { anniversaryConfig } from '../config/anniversary';

interface ProgressAndAudioProps {
  entered: boolean;
}

/**
 * Top hairline scroll progress indicator + discreet bottom-right music control.
 * Never autoplays; plays config.music.src when present or falls back to a soft
 * synthesized ambient chord pad so the experience works out of the box.
 */
export function ProgressAndAudio({ entered }: ProgressAndAudioProps) {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [usingAmbientFallback, setUsingAmbientFallback] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [entered]);

  const startAmbientFallback = () => {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;

    if (!audioCtxRef.current) {
      const ctx = new Ctx();
      const master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.045;
      master.connect(ctx.destination);

      // Warm Fmaj9-like ambient pad frequencies
      const freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        filter.type = 'lowpass';
        filter.frequency.value = 520;
        gain.gain.value = 0.22 / freqs.length;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        osc.start();
        return osc;
      });

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      oscNodesRef.current = oscs;
    } else if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }

    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        muted ? 0 : 0.045,
        audioCtxRef.current.currentTime,
        0.4
      );
    }
    setUsingAmbientFallback(true);
    setPlaying(true);
  };

  const stopAmbientFallback = () => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        0,
        audioCtxRef.current.currentTime,
        0.25
      );
    }
    setPlaying(false);
  };

  const togglePlay = async () => {
    if (playing) {
      if (audioRef.current && !usingAmbientFallback) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        stopAmbientFallback();
      }
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(anniversaryConfig.music.src);
      audio.loop = true;
      audio.volume = 0.55;
      audio.muted = muted;
      audioRef.current = audio;
    }

    try {
      await audioRef.current.play();
      setUsingAmbientFallback(false);
      setPlaying(true);
    } catch {
      // Fallback to gentle ambient pad if placeholder MP3 is not yet supplied
      startAmbientFallback();
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    if (masterGainRef.current && audioCtxRef.current && playing) {
      masterGainRef.current.gain.setTargetAtTime(
        nextMuted ? 0 : 0.045,
        audioCtxRef.current.currentTime,
        0.2
      );
    }
  };

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      oscNodesRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      void audioCtxRef.current?.close();
    };
  }, []);

  return (
    <>
      {entered && (
        <div
          aria-hidden="true"
          className="fixed top-0 right-0 left-0 z-40 h-[2px] bg-[#f4efe6]/5"
        >
          <div
            className="h-full bg-gradient-to-r from-[#c98e92] via-[#d6bfa0] to-[#f4efe6] transition-[width] duration-150 ease-out"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      )}

      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1.5 rounded-full border border-[#d6bfa0]/20 bg-[#131114]/90 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:right-6 sm:bottom-6">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="flex items-center gap-2 rounded-full px-1.5 py-1 text-xs tracking-[0.14em] text-[#f4efe6] transition-colors hover:text-[#d6bfa0]"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5 text-[#d6bfa0]" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#d6bfa0]" />
          )}
          <span className="hidden font-sans-ui text-[11px] uppercase sm:inline">
            {playing ? 'Playing' : 'Sound'}
          </span>
        </button>

        <span aria-hidden="true" className="h-3 w-px bg-[#d6bfa0]/20" />

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          className="rounded-full p-1 text-[#b8afa3] transition-colors hover:text-[#f4efe6]"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 text-[#c98e92]" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </>
  );
}

