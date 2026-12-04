import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#dsa', label: 'DSA' },
  { href: '#contact', label: 'Contact' },
];

function applyMetaColorScheme(value) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', value || 'light dark');
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === 'color-scheme') {
        applyMetaColorScheme(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleThemeToggle = () => {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let stored = null;
    try {
      stored = localStorage.getItem('color-scheme');
    } catch {
      // Fallback to null when storage is unavailable
    }

    const currentlyRendered =
      stored === 'light' || stored === 'dark' ? stored : systemDark ? 'dark' : 'light';
    const target = currentlyRendered === 'dark' ? 'light' : 'dark';
    const systemScheme = systemDark ? 'dark' : 'light';

    if (target === systemScheme) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore storage errors
      }
      applyMetaColorScheme('light dark');
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore storage errors
      }
      applyMetaColorScheme(target);
    }
  };

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand-link" aria-label={`${PROFILE.name} — Home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="brand-text">{PROFILE.brand}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={handleThemeToggle}
            title="Toggle light or dark theme"
          >
            <span className="theme-option-to-dark">
              <MoonIcon size={17} />
              <span className="visually-hidden">Switch to dark theme</span>
            </span>
            <span className="theme-option-to-light">
              <SunIcon size={17} />
              <span className="visually-hidden">Switch to light theme</span>
            </span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download="Vinay_Panchal_Resume.pdf"
            className="btn btn-sm btn-primary nav-cta"
          >
            <DownloadIcon size={15} />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            download="Vinay_Panchal_Resume.pdf"
            className="mobile-nav-link mobile-resume-link"
            onClick={() => setMenuOpen(false)}
          >
            Download Resume (PDF)
          </a>
        </nav>
      )}
    </header>
  );
}
