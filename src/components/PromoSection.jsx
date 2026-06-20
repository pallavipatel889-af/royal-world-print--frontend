import React from 'react';

const PromoSection = () => {
  const handleScrollToPortfolio = (e) => {
    e.preventDefault();
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      const headerEl = document.querySelector('.rpw-header');
      const offset = headerEl ? headerEl.offsetHeight : 120;
      window.scrollTo({ top: portfolioSection.offsetTop - offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="intro"
      style={{
        position: 'relative',
        backgroundColor: '#ffffff',
        backgroundImage: "url('/images/h1-img-2.png')",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'left top',
        backgroundSize: '55% auto',
        width: '100%',
        minHeight: '480px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        padding: '0',
      }}
    >
      {/* Inner content row */}
      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          padding: '50px 60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          gap: '40px',
        }}
      >
        {/* LEFT: Text + Button */}
        <div
          style={{
            width: '48%',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
            paddingLeft: '80px',
          }}
        >
          <h2
            style={{
              fontFamily: "'Arimo', Arial, sans-serif",
              fontSize: '45px',
              fontWeight: 700,
              lineHeight: 1.12,
              color: '#111111',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ display: 'block' }}>New way to print</span>
            <span style={{ display: 'block' }}>your projects with</span>
            <span style={{ display: 'block' }}>best results</span>
          </h2>

          <a
            href="#portfolio"
            onClick={handleScrollToPortfolio}
            className="promo-btn"
          >
            <span className="promo-btn-text">SEE MORE</span>
            <span className="promo-btn-masked">
              <span className="promo-btn-text">SEE MORE</span>
            </span>
          </a>
        </div>

        {/* RIGHT: Products collage image */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-start',
            marginLeft: '-60px',
          }}
        >
          <img
            src="/images/vippng.com-office-stationery-png-3985396.png"
            alt="Print products collage"
            style={{
              width: '700px',
              height: 'auto',
              maxWidth: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Arimo:wght@400;700&display=swap');

        @media (max-width: 900px) {
          #intro {
            background-size: 100% auto !important;
            background-position: top left !important;
            min-height: auto !important;
          }
          #intro > div {
            flex-direction: column !important;
            padding: 50px 24px !important;
          }
          #intro > div > div:first-child {
            width: 100% !important;
            padding-left: 0 !important;
          }
          #intro > div > div:last-child img {
            width: 100% !important;
          }
        @media (max-width: 600px) {
          #intro h2 {
            font-size: 32px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default PromoSection;
