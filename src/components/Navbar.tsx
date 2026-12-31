'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const desktop = window.matchMedia('(min-width: 641px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      window.removeEventListener('scroll', onScroll);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, []);

  return (
    <nav
      className={scrolled || open ? 'navbar navbar-scrolled' : 'navbar'}
      aria-label="Primary navigation"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Mohd Imran home">
        MI<span>.</span>
      </a>
      <button
        className="menu-button"
        ref={menuButton}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-controls="portfolio-navigation"
        aria-expanded={open}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
      >
        <span />
        <span />
      </button>
      <div id="portfolio-navigation" className={open ? 'nav-links nav-open' : 'nav-links'}>
        {links.map(({ href, label }) => (
          <a
            key={href}
            className={href === '#contact' ? 'nav-contact' : undefined}
            href={href}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
