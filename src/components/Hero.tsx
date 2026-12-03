export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-top" aria-hidden="true" />
      <div className="hero-bottom" aria-hidden="true" />
      <h1 className="hero-title" id="hero-title">
        <span className="sr-only">Allison. </span>
        <span className="line-a">Full-stack</span>
        <span className="line-b">in motion</span>
      </h1>
      <div className="hero-support">
        <p>
          I build payment systems on Stellar end to end: contracts, indexers, SDKs, and the
          interfaces that make them legible. Then I make films that show exactly how they work.
        </p>
        <a className="button hero-cta" href="#reel">
          Watch the reel
        </a>
      </div>
      <div className="hero-foot">
        <a href="https://github.com/mallison031" target="_blank" rel="noreferrer">
          github.com/mallison031 ↗
        </a>
        <a href="#accensa">Accensa case film ↓</a>
      </div>
    </section>
  );
}
