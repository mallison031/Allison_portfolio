const STACK = [
  { area: 'Languages', items: ['TypeScript', 'JavaScript', 'Rust', 'Python', 'Go', 'HTML', 'CSS'] },
  { area: 'Front end', items: ['React', 'Next.js'] },
  { area: 'Contracts', items: ['Soroban', 'Stellar SDK'] },
  { area: 'Back end and data', items: ['Node.js', 'PostgreSQL', 'REST APIs'] },
  { area: 'Delivery', items: ['Docker', 'CI'] },
];

export function Technologies() {
  return (
    <section className="section section--field-deep" id="tech" aria-labelledby="tech-title">
      <div className="wrap">
        <div className="tech-head" data-reveal>
          <h2 id="tech-title">The stack I reach for.</h2>
          <p>
            Strongest where the money moves: Rust on Soroban, TypeScript across everything around
            it. These are the tools I have shipped with, not a list of things I have read about.
          </p>
        </div>
        <div className="tech-rows">
          {STACK.map((group) => (
            <div className="tech-row" key={group.area} data-reveal>
              <span className="tech-row__area">{group.area}</span>
              <p className="tech-row__items">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <p className="tech-note" data-reveal>
          The portfolio is the proof: every project above runs on some part of this list, from
          Soroban contracts and Rust tooling to the Next.js interfaces that read them.
        </p>
      </div>
    </section>
  );
}
