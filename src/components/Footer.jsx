import React, { useState } from 'react';

const Footer = ({ currentPage, setCurrentPage }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [quickLinksOpen, setQuickLinksOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleFooterNavClick = (e, targetPage, targetUrl) => {
    e.preventDefault();
    window.history.pushState(null, '', targetUrl);
    if (setCurrentPage) {
      setCurrentPage(targetPage);
    }
    window.scrollTo(0, 0);
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    if (currentPage !== 'home') {
      window.history.pushState(null, '', '/');
      if (setCurrentPage) {
        setCurrentPage('home');
      }
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const headerEl = document.querySelector('.rpw-header');
          const offset = headerEl ? headerEl.offsetHeight : 120;
          window.scrollTo({
            top: element.offsetTop - offset,
            behavior: 'smooth'
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        const headerEl = document.querySelector('.rpw-header');
        const offset = headerEl ? headerEl.offsetHeight : 120;
        window.scrollTo({
          top: element.offsetTop - offset,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <footer id="footer" className="main-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand details */}
          <div className="footer-col">
            <div className="footer-logo">
              <img src="/images/ROYAL-PRINT-WORLD-LOGO-02-300x123.png" alt="Royal Print World Logo" />
            </div>
            <p className="footer-text">
              We transcribe your design ideas and dreams over the paper.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <div className="footer-col-header-wrap">
              <h4 className="footer-col-title">Quick Links</h4>
              <button 
                className={`footer-mobile-toggle-btn ${quickLinksOpen ? 'open' : ''}`}
                onClick={() => setQuickLinksOpen(!quickLinksOpen)}
                aria-label="Toggle Quick Links"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
            <ul className={`footer-links ${quickLinksOpen ? 'open' : 'collapsed'}`}>
              <li className={`footer-link ${currentPage === 'home' ? 'footer-link-purple' : ''}`}>
                <a href="/" onClick={(e) => handleFooterNavClick(e, 'home', '/')}>Home</a>
              </li>
              <li className={`footer-link ${currentPage === 'about' ? 'footer-link-purple' : ''}`}>
                <a href="/about-us/" onClick={(e) => handleFooterNavClick(e, 'about', '/about-us/')}>About Us</a>
              </li>
              <li className={`footer-link ${currentPage === 'contact' ? 'footer-link-purple' : ''}`}>
                <a href="/contact-us/" onClick={(e) => handleFooterNavClick(e, 'contact', '/contact-us/')}>Contact Us</a>
              </li>
              <li className={`footer-link ${currentPage === 'portfolio' ? 'footer-link-purple' : ''}`}>
                <a href="/portfolio/" onClick={(e) => handleFooterNavClick(e, 'portfolio', '/portfolio/')}>Portfolio</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="footer-col footer-col-services">
            <h4 className="footer-col-title">Our Sevices</h4>
            <div className="services-lists-container">
              <ul className="footer-links footer-links--caps services-grid-list">
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Laminate Folder</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Ceramic Catalogue</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Brochure</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Flyer</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Lable</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Business Card</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Letterhead</a>
                </li>
                <li className="footer-link">
                  <a href="#portfolio" onClick={(e) => handleLinkClick(e, 'portfolio')}>Envelope</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 5: Subscribe */}
          <div className="footer-col">
            <h4 className="footer-col-title">Subscribe</h4>
            <div className="footer-subscribe">
              <form onSubmit={handleSubscribe} className="footer-sub-form">
                <input 
                  type="email" 
                  className="footer-sub-input"
                  placeholder="Get weekly newsletters" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="footer-sub-btn" aria-label="Subscribe button">
                  <i className="far fa-paper-plane" style={{ fontSize: '20px' }}></i>
                </button>
              </form>
              {subscribed && (
                <p style={{ color: 'var(--color-success)', fontSize: '12px', marginTop: '4px' }}>
                  ✓ Successfully subscribed!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom row: Copyright & Social media */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            Copyright @2026 All Rights Reserved by Royal Print World | 
            Designed &amp; Developed by <a href="https://fuertedevelopers.in/" target="_blank" rel="noopener noreferrer">Fuerte Developers</a>
          </div>

          <div className="footer-socials">
            <a href="https://facebook.com" className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="Facebook link">
              <i className="icon">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </i>
            </a>
            <a href="https://twitter.com" className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="Twitter link">
              <i className="icon">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </i>
            </a>
            <a href="https://youtube.com" className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="Youtube link">
              <i className="icon">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.107C19.53 3.5 12 3.5 12 3.5s-7.53 0-9.388.556a3.003 3.003 0 00-2.11 2.107C0 8.017 0 12 0 12s0 3.983.502 5.837a3.003 3.003 0 002.11 2.107C4.47 20.5 12 20.5 12 20.5s7.53 0 9.388-.556a3.003 3.003 0 002.11-2.107C24 15.983 24 12 24 12s0-3.983-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
