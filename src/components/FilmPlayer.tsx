import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../lib/hooks';
import { primeAudio, tick, tock } from '../lib/audio';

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
  const [playing, setPlaying] = useState(!reduced);
  const [preview, setPreview] = useState(reduced);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const lastScene = useRef<string>('');
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setPlaying(false);
      setPreview(true);
    } else {
      setPlaying(true);
      setPreview(false);
    }
  }, [reduced]);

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

  useEffect(() => {
    if (!playing) return;
    if (lastScene.current && lastScene.current !== active.id && !muted) tock();
    lastScene.current = active.id;
  }, [active.id, playing, muted]);

  const progress = Math.min(1, Math.max(0, (time - active.start) / (active.end - active.start)));

  function seek(next: number) {
    setPreview(false);
    setTime(Math.min(duration, Math.max(0, next)));
  }

  function jump(index: number) {
    const scene = scenes[index];
    if (!scene) return;
    setTime(scene.start);
    setPreview(reduced);
    setPlaying(!reduced);
  }

  function stepScene(direction: 1 | -1) {
    const index = scenes.findIndex((s) => s.id === active.id);
    const next = scenes[index + direction];
    setPreview(true);
    setPlaying(false);
    if (next) setTime(next.start);
  }

  function toggleMute() {
    if (muted) {
      primeAudio();
      tick();
    }
    setMuted(!muted);
  }

  async function toggleFullscreen() {
    const el = wrapRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        setExpanded(false);
      } else {
        await el.requestFullscreen();
        setExpanded(true);
      }
    } catch {
      setExpanded((e) => !e);
    }
  }

  const sceneIndex = scenes.findIndex((s) => s.id === active.id);

  return (
    <div className="film">
      <div className="film-stage-wrap" ref={wrapRef}>
        <div
          className="stage"
          role="group"
          aria-label={`${label}, ${mmss(duration)}${playing ? ', playing' : ''}`}
          data-ui
        >
          <div className="stage-scene" key={active.id}>
            {active.render(preview ? 1 : progress)}
          </div>
        </div>
      </div>

      <div className="film-controls">
        {reduced && (
          <>
            <button
              className="button button--small"
              type="button"
              onClick={() => stepScene(-1)}
              disabled={sceneIndex <= 0}
            >
              Previous scene
            </button>
            <button
              className="button button--small"
              type="button"
              onClick={() => stepScene(1)}
              disabled={sceneIndex >= scenes.length - 1}
            >
              Next scene
            </button>
          </>
        )}
        <button
          className="button button--ghost button--small"
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
        >
          {muted ? 'Unmute' : 'Mute'}
        </button>
        <button className="button button--ghost button--small" type="button" onClick={toggleFullscreen}>
          {expanded ? 'Exit full screen' : 'Full screen'}
        </button>
        <span className="time">
          {mmss(time)} / {mmss(duration)}
        </span>
        <input
          className="seek"
          type="range"
          min={0}
          max={duration}
          step={0.1}
          value={time}
          aria-label={`Seek ${label.toLowerCase()}`}
          onChange={(e) => seek(Number(e.target.value))}
        />
      </div>

      <div className="chapters" role="group" aria-label="Chapters">
        {scenes.map((scene, i) => (
          <button
            key={scene.id}
            className="chapter"
            type="button"
            aria-current={scene.id === active.id}
            onClick={() => jump(i)}
          >
            {scene.label}
          </button>
        ))}
      </div>

      <p className="film-caption" aria-live="polite">
        <strong>{active.label}</strong>
        <span>{active.caption}</span>
      </p>

      <details className="transcript">
        <summary>Read the transcript</summary>
        <ol>
          {scenes.map((scene) => (
            <li key={scene.id}>
              <strong>{scene.label}.</strong> {scene.transcript}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
