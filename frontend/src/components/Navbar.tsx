import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage, LANGUAGES } from '../i18n/LanguageContext';

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close lang dropdown on outside click
  useEffect(() => {
    if (!langOpen) return;
    const close = () => setLangOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/events', label: t('nav.events') },
    { to: '/chakras', label: t('nav.chakras') },
    { to: '/philosophy', label: t('nav.philosophy') },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === lang)!;

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          Love<span>In</span>Motion
        </Link>

        {/* Desktop nav */}
        <div className="navbar__nav navbar__nav--desktop">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </Link>
          ))}

          {/* Desktop language switcher */}
          <div className="lang-switcher" onClick={(e) => e.stopPropagation()}>
            <button
              className="lang-switcher__trigger"
              onClick={() => setLangOpen(!langOpen)}
              aria-label="Language"
            >
              {currentLang.flag}
            </button>
            {langOpen && (
              <div className="lang-switcher__dropdown">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    className={`lang-switcher__option ${l.code === lang ? 'lang-switcher__option--active' : ''}`}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                  >
                    <span className="lang-switcher__flag">{l.flag}</span>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Hamburger button */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? t('nav.menu.close') : t('nav.menu.open')}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Mobile overlay */}
        {menuOpen && (
          <div className="navbar__overlay" onClick={() => setMenuOpen(false)} />
        )}

        {/* Mobile nav */}
        <div className={`navbar__nav navbar__nav--mobile ${menuOpen ? 'navbar__nav--open' : ''}`}>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__mobile-link ${location.pathname === link.to ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile language switcher — inline buttons */}
          <div className="lang-switcher-mobile">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                className={`lang-switcher-mobile__btn ${l.code === lang ? 'lang-switcher-mobile__btn--active' : ''}`}
                onClick={() => { setLang(l.code); }}
              >
                {l.flag} {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
