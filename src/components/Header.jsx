import React, { useState, useEffect } from 'react';
import logoImg from '../assets/ROYAL-PRINT-WORLD-LOGO-02-300x123.png';

const Header = ({ currentPage, setCurrentPage }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);

      if (currentPage === 'about') { setActiveSection('who-we-are'); return; }
      if (currentPage === 'clients') { setActiveSection('testimonials'); return; }
      if (currentPage === 'contact') { setActiveSection('footer'); return; }

      const sections = ['home', 'portfolio', 'news', 'testimonials', 'footer'];
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    let newUrl = '/';
    if (targetId === 'who-we-are') newUrl = '/about-us/';
    else if (targetId === 'testimonials') newUrl = '/clients/';
    else if (targetId === 'portfolio') newUrl = '/portfolio/';
    else if (targetId === 'footer') newUrl = '/contact-us/';

    window.history.pushState(null, '', newUrl);

    if (targetId === 'who-we-are') { setCurrentPage('about'); window.scrollTo(0, 0); return; }
    if (targetId === 'testimonials') { setCurrentPage('clients'); window.scrollTo(0, 0); return; }
    if (targetId === 'portfolio') { setCurrentPage('portfolio'); window.scrollTo(0, 0); return; }
    if (targetId === 'footer') { setCurrentPage('contact'); window.scrollTo(0, 0); return; }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      if (targetId === 'home') { window.scrollTo(0, 0); return; }
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const headerEl = document.querySelector('.rpw-header');
          const offset = headerEl ? headerEl.offsetHeight : 120;
          window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    if (targetId === 'home') { window.scrollTo(0, 0); return; }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerEl = document.querySelector('.rpw-header');
      const offset = headerEl ? headerEl.offsetHeight : 120;
      window.scrollTo({ top: targetElement.offsetTop - offset, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home', section: 'home' },
    { id: 'who-we-are', label: 'About Us', section: 'who-we-are' },
    { id: 'testimonials', label: 'Clients', section: 'testimonials' },
    { id: 'portfolio', label: 'Portfolio', section: 'portfolio' },
    { id: 'footer', label: 'Contact Us', section: 'footer' },
  ];

  return (
    <>
      {/* ========= DESKTOP HEADER ========= */}
      <header
        className={`rpw-header ${isSticky ? 'rpw-header--sticky' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          width: '100%',
        }}
      >
        <div className="rpw-header-inner">

          {/* LEFT: Logo */}
          <div style={{ flexShrink: 0 }}>
            <a
              href="#"
              onClick={(e) => handleNavClick(e, 'home')}
              style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
            >
              <img
                src={logoImg}
                alt="Royal Print World"
                className="rpw-logo-img"
              />
            </a>
          </div>

          {/* CENTER: Navigation — pushed right of logo with margin */}
          <nav
            aria-label="Main navigation"
            style={{ marginLeft: '60px', display: 'flex', alignItems: 'center' }}
            className="rpw-desktop-nav"
          >
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '40px',
              margin: 0,
              padding: 0,
            }}>
              {navLinks.map(({ id, label, section }) => {
                const isActive = activeSection === section;
                return (
                  <li key={id} style={{ position: 'relative' }}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => handleNavClick(e, id)}
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '16px',
                        fontWeight: isActive ? 600 : 500,
                        color: '#ffffff',
                        textDecoration: 'none',
                        letterSpacing: '0.5px',
                        padding: '8px 0',
                        display: 'block',
                        position: 'relative',
                        transition: 'color 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                      className="rpw-nav-link"
                    >
                      {label}

                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* SPACER: pushes search to far right */}
          <div style={{ flex: 1 }} />

          {/* RIGHT: Search icon */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
            <div className="rpw-search-wrap" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              {/* Expandable input */}
              <form
                onSubmit={(e) => { e.preventDefault(); setSearchExpanded(false); setSearchVal(''); }}
                style={{
                  overflow: 'hidden',
                  transition: 'width 0.3s ease, opacity 0.3s ease',
                  width: searchExpanded ? '200px' : '0px',
                  opacity: searchExpanded ? 1 : 0,
                  display: 'flex',
                  backgroundColor: searchExpanded ? '#ffffff' : 'transparent',
                  borderRadius: '4px',
                  paddingRight: searchExpanded ? '32px' : '0',
                }}
              >
                <input
                  type="search"
                  placeholder="Search..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '8px 12px',
                    color: '#232937',
                    fontSize: '14px',
                    outline: 'none',
                    width: '100%',
                    fontFamily: "'Outfit', sans-serif",
                  }}
                />
              </form>

              {/* Search Button */}
              <button
                onClick={() => setSearchExpanded(!searchExpanded)}
                aria-label="Toggle search"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px',
                  color: '#ffffff',
                  position: searchExpanded ? 'absolute' : 'relative',
                  right: searchExpanded ? '2px' : 'unset',
                  top: searchExpanded ? '50%' : 'unset',
                  transform: searchExpanded ? 'translateY(-50%)' : 'none',
                  transition: 'color 0.2s',
                  zIndex: 1,
                }}
                className="rpw-search-btn"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
                  stroke={searchExpanded ? '#232937' : 'currentColor'}
                  strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="rpw-hamburger"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open mobile menu"
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '5px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '6px',
              }}
            >
              <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: '2px' }} />
              <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: '2px' }} />
              <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: 'rgba(255,255,255,0.88)', borderRadius: '2px' }} />
            </button>
          </div>

        </div>
      </header>

      {/* ========= MOBILE DRAWER ========= */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 1998, backdropFilter: 'blur(2px)',
          }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: isMobileMenuOpen ? 0 : '-320px',
        width: '300px',
        backgroundColor: '#fafafa',
        zIndex: 1999,
        padding: '32px 24px',
        transition: 'left 0.3s ease',
        boxShadow: isMobileMenuOpen ? '0 4px 20px rgba(0,0,0,0.15)' : 'none',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '15px',
            fontWeight: 700,
            color: '#000000',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '32px',
            alignSelf: 'flex-end',
            padding: 0,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
          Close
        </button>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {navLinks.map(({ id, label, section }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '18px',
                  display: 'block',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  color: '#000000',
                  fontWeight: 700,
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Inline CSS for hover effects & responsive */}
      <style>{`
        .rpw-nav-link:hover {
          color: #ffffff !important;
          opacity: 0.85;
        }
        .rpw-nav-link:hover .rpw-nav-underline {
          width: 100% !important;
        }
        .rpw-search-btn:hover {
          opacity: 0.75;
        }

        @media (max-width: 1024px) {
          .rpw-desktop-nav {
            display: none !important;
          }
          .rpw-hamburger {
            display: flex !important;
            flex-direction: column;
            gap: 6px;
            padding: 8px;
          }
          .rpw-hamburger span {
            display: block;
            width: 28px;
            height: 3px;
            background-color: #ffffff;
            border-radius: 0;
          }
        }

        @media (min-width: 1025px) {
          .rpw-hamburger {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
