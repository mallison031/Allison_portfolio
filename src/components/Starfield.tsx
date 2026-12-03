import type { CSSProperties } from 'react';

type Star = {
  x: number;
  y: number;
  r: number;
  o: number;
  twinkle: boolean;
  tw: number;
  td: number;
  spark: boolean;
  mx: number;
  my: number;
  md: number;
  mo: number;
};

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261203);

// Stars are generated slightly beyond the viewBox so the drifting layers never
// expose an empty edge. Each star also wanders a few pixels of its own, with a
// larger amplitude the closer its layer sits.
function makeStars(count: number, min: number, max: number, twinkleRate: number, amp: number): Star[] {
  return Array.from({ length: count }, () => ({
    x: -60 + rand() * 1720,
    y: -60 + rand() * 1120,
    r: min + rand() * (max - min),
    o: 0.3 + rand() * 0.62,
    twinkle: rand() < twinkleRate,
    tw: 3.5 + rand() * 6,
    td: rand() * 10,
    spark: false,
    mx: (rand() * 2 - 1) * amp,
    my: (rand() * 2 - 1) * amp,
    md: 6 + rand() * 7,
    mo: rand() * 12,
  }));
}

const FAR = makeStars(64, 0.7, 1.4, 0.3, 0.9);
const MID = makeStars(56, 1.2, 2.1, 0.34, 1.6);
const NEAR: Star[] = makeStars(30, 1.8, 2.8, 0.4, 2.6)
  .concat(makeStars(8, 2.9, 3.8, 1, 2.6))
  .map((star) => (star.r > 2.85 ? { ...star, spark: true, twinkle: false, o: 0.75 + rand() * 0.25 } : star));

type Shooter = {
  x: number;
  y: number;
  angle: number;
  dist: number;
  dur: number;
  delay: number;
  size: number;
};

// Angles are degrees from the +x axis with y pointing down, so 120–170 sweeps
// down-left and 30–45 falls toward the right.
const SHOOTERS: Shooter[] = [
  { x: 880, y: 95, angle: 160, dist: 530, dur: 8.5, delay: 2, size: 1 },
  { x: 1520, y: 280, angle: 150, dist: 520, dur: 12.5, delay: 6.5, size: 0.78 },
  { x: 1010, y: 205, angle: 122, dist: 560, dur: 15, delay: 10.5, size: 1.35 },
  { x: 180, y: 70, angle: 33, dist: 490, dur: 18.5, delay: 15, size: 1.05 },
];

const TRAIL_LENGTH = 160;

function StarShape({ star }: { star: Star }) {
  const className = star.spark
    ? 'starfield__star is-spark'
    : star.twinkle
      ? 'starfield__star is-twinkle'
      : 'starfield__star';
  const style = star.spark || star.twinkle
    ? ({ '--tw': `${star.tw}s`, '--td': `-${star.td}s` } as CSSProperties)
    : undefined;
  const floatStyle = {
    '--mx': `${star.mx}px`,
    '--my': `${star.my}px`,
    '--md': `${star.md}s`,
    '--mo': `-${star.mo}s`,
  } as CSSProperties;

  if (star.spark) {
    const { x, y, r } = star;
    const w = r * 0.24;
    return (
      <g className="starfield__float" style={floatStyle}>
        <path
          className={className}
          style={style}
          fill="currentColor"
          fillOpacity={star.o}
          d={`M${x} ${y - r}L${x + w} ${y - w}L${x + r} ${y}L${x + w} ${y + w}L${x} ${y + r}L${x - w} ${y + w}L${x - r} ${y}L${x - w} ${y - w}Z`}
        />
      </g>
    );
  }

  return (
    <g className="starfield__float" style={floatStyle}>
      <circle
        className={className}
        style={style}
        cx={star.x}
        cy={star.y}
        r={star.r}
        fill="currentColor"
        fillOpacity={star.o}
      />
    </g>
  );
}

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="starfield__layer starfield__layer--far">
          {FAR.map((star, index) => (
            <StarShape key={index} star={star} />
          ))}
        </g>
        <g className="starfield__layer starfield__layer--mid">
          {MID.map((star, index) => (
            <StarShape key={index} star={star} />
          ))}
        </g>
        <g className="starfield__layer starfield__layer--near">
          {NEAR.map((star, index) => (
            <StarShape key={index} star={star} />
          ))}
        </g>
        {SHOOTERS.map((shooter, index) => {
          const rad = (shooter.angle * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          const tail = TRAIL_LENGTH * shooter.size;
          const tailX = -cos * tail;
          const tailY = -sin * tail;
          const gradientId = `starfield-shoot-trail-${index}`;
          return (
            <g key={index} transform={`translate(${shooter.x} ${shooter.y})`}>
              <defs>
                <linearGradient
                  id={gradientId}
                  gradientUnits="userSpaceOnUse"
                  x1={tailX}
                  y1={tailY}
                  x2="0"
                  y2="0"
                >
                  <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                  <stop offset="0.55" stopColor="currentColor" stopOpacity="0.55" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="1" />
                </linearGradient>
              </defs>
              <g
                className="starfield__shoot"
                style={
                  {
                    '--sx': `${cos * shooter.dist}px`,
                    '--sy': `${sin * shooter.dist}px`,
                    '--sd': `${shooter.dur}s`,
                    '--sdl': `${shooter.delay}s`,
                  } as CSSProperties
                }
              >
                <line
                  x1={tailX}
                  y1={tailY}
                  x2="0"
                  y2="0"
                  stroke={`url(#${gradientId})`}
                  strokeWidth={4.6 * shooter.size}
                  strokeLinecap="round"
                  strokeOpacity="0.3"
                />
                <line
                  x1={tailX}
                  y1={tailY}
                  x2="0"
                  y2="0"
                  stroke={`url(#${gradientId})`}
                  strokeWidth={2.1 * shooter.size}
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r={5 * shooter.size} fill="currentColor" fillOpacity="0.3" />
                <circle cx="0" cy="0" r={2.6 * shooter.size} fill="currentColor" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
