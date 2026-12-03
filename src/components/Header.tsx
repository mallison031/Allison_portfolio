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

type Theme = 'dark' | 'light';

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7a8.4 8.4 0 1 0 10.9 10.9Z" />
    </svg>
  );
}

export function Header() {
  const [theme, setTheme] = useState<Theme>(readTheme);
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

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('theme', next);
    } catch {
      // storage can be unavailable; the toggle still holds for this visit
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#1a2039' : '#f2ece2');
    setTheme(next);
  };

  return (
    <>
      <header
        className={['site-header', stuck && 'is-stuck', open && 'is-open'].filter(Boolean).join(' ')}
        data-field={field}
      >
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
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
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
