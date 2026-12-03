import type { CSSProperties } from 'react';
import { disciplineLabel, work } from '../content/work';
import { PROJECTS } from '../content/projects';
import { PRODUCTS } from '../content/products';

export function Portfolio() {
  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="wrap">
        <div className="projects-head" data-reveal>
          <h2 id="portfolio-title">The portfolio.</h2>
          <p>
            Everything I have shipped, in one place: three open-source systems with contracts,
            services, SDKs and interfaces all public; five products that carry the same habit into
            other domains; and the full commit record behind them. Every claim links to the code
            that answers for it.
          </p>
        </div>

        <div className="portfolio-group" data-reveal>
          <h3 className="portfolio-group__title">Open source systems</h3>
          <p className="portfolio-group__note">
            Three systems, built in the open. Each started with a gap I could not close with the
            tools that existed.
          </p>
        </div>

        {PROJECTS.map((project) => (
          <article className="project" key={project.name} data-reveal>
            <div className="project-head">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-tag">{project.tag}</p>
              <p className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                ))}
              </p>
            </div>
            <div className="project-body">
              <p className="project-lead">{project.lead}</p>
              <p>{project.body}</p>
              <ol className="project-path">
                {project.path.map((step) => (
                  <li key={step.step}>
                    <strong>{step.step}.</strong>
                    <span>{step.detail}</span>
                  </li>
                ))}
              </ol>
              <p className="project-proof">
                {project.proof.map((fact) => (
                  <span key={fact.label}>
                    <strong>{fact.value}</strong> {fact.label}
                  </span>
                ))}
              </p>
            </div>
          </article>
        ))}

        <div className="portfolio-group" data-reveal>
          <h3 className="portfolio-group__title">Products and experiments</h3>
          <p className="portfolio-group__note">
            A private accountability build, a hospital guarantee on NEAR, a store that reconciles
            itself, a signal desk in a chat window, and a one-page invitation.
          </p>
        </div>

        {PRODUCTS.map((product) => (
          <article className="product" key={product.name} data-reveal>
            <div className="product-head">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-tag">{product.tag}</p>
              <p className="product-links">
                {product.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {link.label}
                    {link.external ? ' ↗' : ''}
                  </a>
                ))}
              </p>
            </div>
            <div className="product-body">
              <p className="product-lead">{product.lead}</p>
              <p>{product.body}</p>
              <p>{product.detail}</p>
              <p className="product-proof">
                {product.proof.map((fact) => (
                  <span key={fact.label}>
                    <strong>{fact.value}</strong> {fact.label}
                  </span>
                ))}
              </p>
            </div>
            {product.figure && (
              <figure className="product-figure">
                <img src={product.figure.src} alt={product.figure.alt} loading="lazy" />
                <figcaption>{product.figure.caption}</figcaption>
              </figure>
            )}
          </article>
        ))}

        <div className="portfolio-group" data-reveal>
          <h3 className="portfolio-group__title">The full record</h3>
          <p className="portfolio-group__note">
            Twenty-eight repositories ordered by commits authored in 2026. Forty-three more carry
            the long tail. Each spine links to the repository.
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
