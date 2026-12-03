const ROWS = [
  { label: 'Code', text: 'github.com/mallison031', href: 'https://github.com/mallison031' },
  { label: 'Payments', text: 'Accensa', href: 'https://github.com/accensa' },
  { label: 'Purchases', text: 'Pactwright', href: 'https://github.com/Pactwright' },
  { label: 'Costs', text: 'Tollcraft', href: 'https://github.com/Tollcraft' },
];

export function Contact() {
  return (
    <section className="section section--tight" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" data-reveal>
          Find the work.
        </h2>
        <p className="contact-note" data-reveal>
          Everything is public: contracts, indexers, SDKs, interfaces, and the checks between them.
          Start with a repository.
        </p>
        <div className="contact-rows" data-reveal>
          {ROWS.map((row) => (
            <a
              className="contact-row"
              key={row.href}
              href={row.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-row__label">{row.label}</span>
              <span>{row.text}</span>
              <span className="contact-row__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
