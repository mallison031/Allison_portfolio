import type { CSSProperties } from 'react';
import { disciplineLabel, work } from '../content/work';

export function WorkIndex() {
  return (
    <section className="section" id="index" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-head" data-reveal>
          <div>
            <h2 id="work-title">The year, by commits.</h2>
          </div>
          <p>
            The full record: twenty-eight repositories ordered by commits authored in 2026.
            Forty-three more carry the long tail. Each spine links to the repository.
          </p>
        </div>
        <div className="spines">
          {work.map((entry, i) => (
            <a
              key={entry.repo}
              className={`spine spine--${entry.discipline}`}
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              title={`${entry.repo}, ${entry.commits} commits in 2026`}
              aria-label={`${entry.repo}, ${entry.commits} commits in 2026, ${disciplineLabel[entry.discipline]}`}
              style={{ '--d': `${i * 22}ms` } as CSSProperties}
              data-reveal
            >
              <span>{entry.name}</span>
              <span className="spine__disc">
                {entry.commits} · {disciplineLabel[entry.discipline]}
              </span>
            </a>
          ))}
        </div>
        <p className="stages-note" data-reveal>
          Counts are commits, not lines or hours. The full set spans seventy-one repositories in
          forty-six organisations.
        </p>
      </div>
    </section>
  );
}
