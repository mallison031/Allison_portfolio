import { TECH } from '../content/logos';
import type { Tech } from '../content/logos';

function Logo({ tech }: { tech: Tech }) {
  if (!tech.path) {
    return (
      <svg
        className="tech-logo"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <rect x="3.5" y="3.5" width="17" height="17" />
        <path d="M3.5 8.2h17M7.83 3.5v17M12 3.5v17M16.17 3.5v17" />
        <circle cx="7.83" cy="5.9" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="5.9" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="16.17" cy="5.9" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="7.83" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="16.17" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="7.83" cy="16.3" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="16.3" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="16.17" cy="16.3" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg className="tech-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={tech.path} fill="currentColor" />
    </svg>
  );
}

function Line({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="tech-line" aria-hidden={hidden ? 'true' : undefined}>
      {TECH.map((tech) => (
        <li className="tech-tile" key={tech.name}>
          <Logo tech={tech} />
          <span className="tech-tile__name">{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Technologies() {
  return (
    <section className="tech-section" id="tech" aria-labelledby="tech-title">
      <div className="wrap">
        <div className="tech-head">
          <h2 id="tech-title">The stack I reach for.</h2>
          <p>
            Strongest where the money moves: Rust on Soroban, TypeScript across everything around
            it. These are the tools I have shipped with, not a list of things I have read about.
          </p>
        </div>
        <p className="tech-groups">
          Languages · Front end · Contracts · Back end and data · Delivery
        </p>
      </div>

      <div className="tech-marquee">
        <div className="tech-track">
          <Line />
          <Line hidden />
        </div>
      </div>
    </section>
  );
}
