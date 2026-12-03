import { useEffect, useRef, useState } from 'react';

const NAV = [
  { label: 'Reel', href: '#reel' },
  { label: 'Accensa', href: '#accensa' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Tech', href: '#tech' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [field, setField] = useState<'bg' | 'pink'>('bg');
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const pink = Array.from(document.querySelectorAll<HTMLElement>('[data-field="pink"]'));
    const update = () => {
      frame.current = 0;
      let next: 'bg' | 'pink' = 'bg';
      for (const el of pink) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom > 80) next = 'pink';
      }
      setField(next);
      setStuck(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={stuck ? 'site-header is-stuck' : 'site-header'} data-field={field}>
        <a className="wordmark" href="#top" aria-label="Allison, back to top">
          Allison
        </a>
        <div className="header-right">
          <nav className="header-nav" aria-label="Sections">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            className="header-action"
            href="https://github.com/mallison031"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Sections">
          <button
            className="mobile-menu__close"
            type="button"
            onClick={() => setOpen(false)}
            autoFocus
          >
            Close
          </button>
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
