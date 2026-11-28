import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    let frame;

    function updateNavigation() {
      frame = undefined;
      const marker = Math.max(125, window.innerHeight * 0.29);
      let current = 'home';

      for (const [id] of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      }

      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
        current = 'contact';
      }

      setActive(current);
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = requestAnimationFrame(updateNavigation);
    }

    updateNavigation();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu();
      menuToggle.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <nav className="container site-container site-nav" aria-label="Main navigation">
        <a className="nav-brand" href="#home" onClick={closeMenu} aria-label={profile.name + ' home'}>
          <span className="brand-mark" aria-hidden="true">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <button
          ref={menuToggle}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={menuOpen ? 'bi bi-x-lg' : 'bi bi-list'} aria-hidden="true" />
        </button>

        <div className={'nav-menu' + (menuOpen ? ' is-open' : '')} id="main-navigation">
          <ul className="nav-links">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-outline nav-cv" href={profile.cv} download onClick={closeMenu}>
            <i className="bi bi-download" aria-hidden="true" /> Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}
