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
          Hi, I’m Allison, a full stack developer who likes building things people actually use. I’m
          not tied to one language or stack. I pick whatever fits the job and learn what I need
          along the way. Most of my projects start the same way. I notice a task that takes too long
          or goes wrong too often, and I build something that handles it.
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
