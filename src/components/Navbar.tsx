'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);
  return (
    <nav className={scrolled ? 'navbar navbar-scrolled' : 'navbar'} aria-label="Primary navigation">
      <a className="brand" href="#home" onClick={close} aria-label="Mohd Imran home">MI<span>.</span></a>
      <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle menu"><span /><span /></button>
      <div className={open ? 'nav-links nav-open' : 'nav-links'}>
        <a href="#work" onClick={close}>Work</a><a href="#about" onClick={close}>About</a><a href="#experience" onClick={close}>Experience</a><a href="#skills" onClick={close}>Skills</a><a className="nav-contact" href="#contact" onClick={close}>Let&apos;s talk <span>↗</span></a>
      </div>
    </nav>
  );
}
