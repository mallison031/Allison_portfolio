const CHANNELS = [
  {
    label: 'Email',
    text: 'muyideenallison@gmail.com',
    href: 'mailto:muyideenallison@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    text: 'github.com/mallison031',
    href: 'https://github.com/mallison031',
    external: true,
  },
];

export function Contact() {
  return (
    <section className="section section--tight" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" data-reveal>
          Reach me.
        </h2>
        <p className="contact-note" data-reveal>
          For work, a walkthrough, or a question about any of the systems above, use email or GitHub.
          Both come straight to me.
        </p>
        <div className="contact-rows" data-reveal>
          {CHANNELS.map((channel) => (
            <a
              className="contact-row"
              key={channel.href}
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="contact-row__label">{channel.label}</span>
              <span>{channel.text}</span>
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
