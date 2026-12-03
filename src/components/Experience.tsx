const ROLES = [
  {
    role: 'Freelancer',
    note: 'Client work taken end to end: the brief, the build, the hand-off, and the part after launch. The habit of shipping the whole path started here.',
  },
  {
    role: 'Vibecoder',
    note: 'Building with AI in the loop: agents and tools at speed, my own reading and review between them. Fast only counts when the output can be checked.',
  },
  {
    role: 'Cryptocurrency and Stellar developer',
    note: 'Payment rails on Stellar and Soroban: x402 receipts, escrowed purchases, cost tooling, and the interfaces that make each one legible. This is the work the portfolio shows.',
  },
  {
    role: 'BSc Agriculture Science, OOU',
    note: 'Olabisi Onabanjo University. The degree that came first. Farming taught me that a system only works when every condition is right; code is the same discipline with faster feedback.',
  },
];

export function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="experience-head" data-reveal>
          <h2 id="experience-title">The path here.</h2>
          <p>
            Four chapters, in the order they happened: the degree, the client work, the AI-assisted
            build years, and the move into payment systems on Stellar.
          </p>
        </div>
        <ol className="experience-list">
          {ROLES.map((item, i) => (
            <li className="experience-item" key={item.role} data-reveal>
              <span className="experience-index">{i + 1}</span>
              <h3 className="experience-role">{item.role}</h3>
              <p className="experience-note">{item.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
