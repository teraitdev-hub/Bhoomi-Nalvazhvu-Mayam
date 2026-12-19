import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MdArrowForward, MdKeyboardArrowDown, MdLanguage } from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { BhoomiLogo } from './BhoomiLogo';

export function Navbar() {
  const { lang, setLang, t, languages } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const mobileStripRef = useRef(null);
  const { pathname } = useLocation();

  const activeLang = languages.find((item) => item.code === lang) || languages[0];

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const activeEl = mobileStripRef.current?.querySelector('.is-active');
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [pathname]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/crisis', label: t.nav.crisis },
    { to: '/evm-fieldwork', label: t.nav.evm },
    { to: '/activities', label: t.nav.activities },
  ];

  const allMobileItems = [...navItems, { to: '/contact', label: t.nav.contact }];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-pill-bar">
        <NavLink to="/" className="brand-link">
          <span className="nav-brand-desktop">
            <BhoomiLogo height={34} />
          </span>
          <span className="nav-brand-mobile">
            <BhoomiLogo height={40} wordmarkColor="#5C2E14" />
          </span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switcher" ref={dropdownRef}>
            <button
              type="button"
              className="lang-btn"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={t.nav.languageBtnLabel}
            >
              <MdLanguage size={16} aria-hidden="true" />
              <span>{activeLang.shortCode}</span>
              <MdKeyboardArrowDown size={15} aria-hidden="true" />
            </button>

            {langOpen && (
              <div className="lang-menu" role="listbox" aria-label="Select Language">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={item.code === lang}
                    className={`lang-option ${item.code === lang ? 'is-active' : ''}`}
                    onClick={() => {
                      setLang(item.code);
                      setLangOpen(false);
                    }}
                  >
                    <span>{item.nativeLabel}</span>
                    <span className="lang-option-en">{item.englishLabel}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/contact" className="btn btn-primary nav-cta-pill" style={{ minHeight: 38, padding: '0.35rem 0.45rem 0.35rem 1rem' }}>
            <span>{t.nav.contact}</span>
            <span className="btn-circle-arrow">
              <MdArrowForward size={14} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>

      <nav ref={mobileStripRef} className="mobile-strip-nav" aria-label="Mobile Navigation">
        {allMobileItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `mobile-strip-link ${isActive ? 'is-active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
