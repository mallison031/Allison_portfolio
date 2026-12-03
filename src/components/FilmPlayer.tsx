import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../lib/hooks';

export type FilmScene = {
  id: string;
  label: string;
  start: number;
  end: number;
  caption: string;
  transcript: string;
  render: (progress: number) => ReactNode;
};

type Props = {
  label: string;
  duration: number;
  scenes: FilmScene[];
};

function mmss(seconds: number) {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rest = Math.floor(s % 60);
  return `${String(m).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

export function FilmPlayer({ label, duration, scenes }: Props) {
  const reduced = useReducedMotion();
  const [time, setTime] = useState(0);
  const playing = !reduced;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.12);
      last = now;
      setTime((t) => {
        const next = t + dt;
        return next >= duration ? next % duration : next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration]);

  const active = useMemo(() => {
    return scenes.find((s) => time >= s.start && time < s.end) ?? scenes[scenes.length - 1];
  }, [scenes, time]);

  const progress = Math.min(1, Math.max(0, (time - active.start) / (active.end - active.start)));

  return (
    <div className="film">
      <div className="film-stage-wrap">
        <div
          className="stage"
          role="group"
          aria-label={`${label}, ${mmss(duration)}${playing ? ', playing' : ''}`}
          data-ui
        >
          <div className="stage-scene" key={active.id}>
            {active.render(reduced ? 1 : progress)}
          </div>
        </div>
      </div>
    </div>
  );
}
