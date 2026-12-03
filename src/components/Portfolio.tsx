import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { disciplineLabel, work } from '../content/work';
import { PROJECTS } from '../content/projects';
import { PRODUCTS } from '../content/products';

const LENS_RADIUS = 105;
const LENS_ZOOM = 1.45;
const LENS_LIFT = 36;
const LENS_FOCUS_Y = 76;

export function Portfolio() {
  const [hotRepo, setHotRepo] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const lensContentRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const pointRef = useRef({ x: 0, cx: 0, cy: 0 });

  const lensAllowed = () =>
    window.matchMedia('(min-width: 1201px) and (hover: hover) and (pointer: fine)').matches;

  const paintLens = () => {
    frameRef.current = 0;
    const lens = lensRef.current;
    const content = lensContentRef.current;
    if (!lens || !content) return;
    const { x, cx, cy } = pointRef.current;
    const size = LENS_RADIUS * 2;
    let top = cy - size - LENS_LIFT;
    if (top < 72) top = cy + LENS_LIFT;
    top = Math.min(Math.max(top, 72), window.innerHeight - size - 12);
    const left = Math.min(Math.max(cx - LENS_RADIUS, 8), window.innerWidth - size - 8);
    lens.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    content.style.transform = `translate3d(${LENS_RADIUS - x * LENS_ZOOM}px, ${LENS_RADIUS - LENS_FOCUS_Y * LENS_ZOOM}px, 0) scale(${LENS_ZOOM})`;
  };

  const aimLens = (event: ReactPointerEvent<HTMLDivElement>) => {
    const row = rowRef.current;
    if (!row || !lensAllowed()) return;
    const rect = row.getBoundingClientRect();
    pointRef.current = {
      x: event.clientX - rect.left + row.scrollLeft,
      cx: event.clientX,
      cy: event.clientY,
    };
    if (!frameRef.current) frameRef.current = requestAnimationFrame(paintLens);
  };

  const openLens = (event: ReactPointerEvent<HTMLDivElement>) => {
    const row = rowRef.current;
    const content = lensContentRef.current;
    if (!row || !content || !lensAllowed()) return;
    content.style.width = `${row.scrollWidth}px`;
    content.style.height = `${row.scrollHeight}px`;
    lensRef.current?.classList.add('is-on');
    aimLens(event);
  };

  const closeLens = () => {
    lensRef.current?.classList.remove('is-on');
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
  };

  useEffect(() => {
    const onScroll = () => closeLens();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="wrap">
        <div className="projects-head" data-reveal>
          <h2 id="portfolio-title">The portfolio.</h2>
          <p>
            Everything I have shipped, in one place: three open-source systems with contracts,
            services, SDKs and interfaces all public; six products and experiments that carry the
            same habit into other domains; and the full commit record behind them. Every claim
            links to the code that answers for it.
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
            itself, a signal desk in a chat window, an operator workflow for the coding agent I
            run, and a one-page invitation.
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
                <img
                  src={product.figure.src}
                  alt={product.figure.alt}
                  width={product.figure.width}
                  height={product.figure.height}
                  loading="lazy"
                />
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

        <div
          className="spines"
          ref={rowRef}
          onPointerEnter={openLens}
          onPointerMove={aimLens}
          onPointerLeave={closeLens}
        >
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
              onPointerEnter={() => setHotRepo(entry.repo)}
              onPointerLeave={() => setHotRepo((current) => (current === entry.repo ? null : current))}
              onFocus={() => setHotRepo(entry.repo)}
              onBlur={() => setHotRepo((current) => (current === entry.repo ? null : current))}
              data-reveal
            >
              <span>{entry.name}</span>
              <span className="spine__disc">
                {entry.commits} · {disciplineLabel[entry.discipline]}
              </span>
            </a>
          ))}
        </div>

        <div className="spine-lens" ref={lensRef} aria-hidden="true">
          <div className="spine-lens__content" ref={lensContentRef}>
            {work.map((entry) => (
              <div
                key={entry.repo}
                className={`spine spine--${entry.discipline} spine--echo${
                  hotRepo === entry.repo ? ' is-hot' : ''
                }`}
              >
                <span>{entry.name}</span>
                <span className="spine__disc">
                  {entry.commits} · {disciplineLabel[entry.discipline]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="stages-note" data-reveal>
          Counts are commits, not lines or hours. The full set spans seventy-one repositories in
          forty-six organisations.
        </p>
      </div>
    </section>
  );
}
