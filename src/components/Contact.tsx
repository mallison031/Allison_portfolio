import type { FormEvent } from 'react';

const CHANNELS = [
  {
    label: 'Email',
    text: 'muyideenallison@gmail.com',
    href: 'mailto:muyideenallison@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    text: '@mallison031',
    href: 'https://github.com/mallison031',
    external: true,
  },
  {
    label: 'X',
    text: '@opeyemi_allison',
    href: 'https://x.com/opeyemi_allison',
    external: true,
  },
  {
    label: 'Snapchat',
    text: '@trpxz.4lli3on',
    href: 'https://www.snapchat.com/@trpxz.4lli3on',
    external: true,
  },
];

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Portfolio — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:muyideenallison@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section section--tight" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-head" data-reveal>
          <h2 id="contact-title">Reach me.</h2>
          <p>
            For work, a walkthrough, or a question about any of the systems above. Write below, or
            take one of the channels beside the form.
          </p>
        </div>

        <div className="contact-grid" data-reveal>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Name</span>
              <input name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="field">
              <span>What is it about?</span>
              <textarea
                name="message"
                rows={4}
                placeholder="A build, a walkthrough, a question — a line or two is enough."
                required
              />
            </label>
            <button className="button contact-send" type="submit">
              Send message
              <span aria-hidden="true">↗</span>
            </button>
            <p className="contact-note">
              The form is a placeholder while there is no backend: sending it opens your mail app
              with the message filled in.
            </p>
          </form>

          <div className="contact-aside">
            <p className="contact-aside__label">Or reach me directly</p>
            <ul className="contact-channels">
              {CHANNELS.map((channel) => (
                <li key={channel.href}>
                  <a
                    className="contact-channel"
                    href={channel.href}
                    {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    <span className="contact-channel__label">{channel.label}</span>
                    <span className="contact-channel__handle">
                      {channel.text}
                      <span className="contact-channel__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
