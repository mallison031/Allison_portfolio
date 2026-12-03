export function Showcase() {
  return (
    <section
      className="section section--field-pink"
      data-field="pink"
      aria-labelledby="showcase-title"
    >
      <div className="wrap">
        <div className="showcase-head" data-reveal>
          <h2 id="showcase-title">Two ends, one loop.</h2>
          <p>
            The contract and the client are built together: the same hashes, the same proof rules,
            the same words for a payment. The interface is not a skin over the system; it is a
            second implementation of the check.
          </p>
        </div>
        <div className="specimens" data-reveal>
          <div className="specimen specimen--fit">
            <div className="specimen__word">Contract</div>
            <p className="specimen__meta">Rust · Soroban</p>
          </div>
          <div className="specimen specimen--fit specimen--wide">
            <div className="specimen__word">Client</div>
            <p className="specimen__meta">TypeScript · React</p>
          </div>
        </div>
      </div>
    </section>
  );
}
