export function Stats() {
  return (
    <section className="section section--field-deep stats" aria-labelledby="stats-title">
      <div className="wrap stats-grid">
        <h2 className="stats-heading" id="stats-title" data-reveal>
          <span className="fig">1,755</span> commits in 2026.
        </h2>
        <div className="stats-body" data-reveal>
          <p>
            Across <span className="fig">71</span> repositories and <span className="fig">46</span>{' '}
            organisations. <span className="fig">1,422</span> of them,{' '}
            <span className="fig">81%</span>, went into Stellar and Soroban. The second track is
            AI-agent commerce, at <span className="fig">484</span> commits.
          </p>
          <p className="stages-note">
            Tracks overlap: a payment product on Stellar also belongs to agent commerce. Counts
            come from the contribution calendar for the account, not from estimates.
          </p>
        </div>
      </div>
    </section>
  );
}
