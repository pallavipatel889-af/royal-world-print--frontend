import React, { useState, useEffect } from 'react';

const CATEGORIES = ['ALL', 'LAMINATE BOOK', 'CATALOGUE', 'BOX', 'STATIONARY', 'FLYER'];

const portfolioItems = [
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/01-2-1-1300x1300.jpg', alt: 'Crystal Laminate Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/02-2-1.jpg', alt: 'Open Book Design', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/01-scaled.jpg', alt: 'Imperio Colorado Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/02-scaled.jpg', alt: 'Laminate Sample Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/03-scaled.jpg', alt: 'DIT Print Orange Box', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/01_2-scaled.jpg', alt: 'Dark Laminate Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/02_2-scaled.jpg', alt: 'Wellstona Catalogue', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/01_1-scaled.jpg', alt: 'Open Catalogue Pages', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/02_1-1-scaled.jpg', alt: 'Teal Laminate Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mock-up-01-1300x1300.jpg', alt: 'Open Book Brown Pages', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mock-up-03-1300x1300.jpg', alt: 'Purple Catalogue', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mock-up-02-1300x1300.jpg', alt: 'Wood Pattern Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mokup-01-scaled.jpg', alt: 'Cura Sanitary Mockup', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mokup-02-scaled.jpg', alt: 'Westona Book Mockup', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/03/mokup-03-scaled.jpg', alt: 'Dark Pages Book', category: 'LAMINATE BOOK' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/04/cura-sanitary-scaled.jpg', alt: 'Cura Sanitary Catalogue', category: 'CATALOGUE' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2023/04/Perfect_Binding_Brochure_Mockup_6-scaled.jpg', alt: 'Perfect Binding Brochure', category: 'CATALOGUE' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2022/07/BOX-DESIGN-scaled.jpg', alt: 'Horse Box Design', category: 'BOX' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2022/07/BOX2.jpg', alt: 'Pineleaf Green Box', category: 'BOX' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2022/07/Stationery_Mockup_1-min-1-scaled.jpg', alt: 'Stationery Mockup Set', category: 'STATIONARY' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2022/07/madhusudan_8.jpg', alt: 'Innovative Forever Flyer', category: 'STATIONARY' },
  { src: 'https://royalprintworld.com/wp-content/uploads/2022/07/FLYER-min-1-scaled.jpg', alt: 'Home Decor Flyer', category: 'FLYER' },
];

const Portfolio = ({ isPage = false }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const [isMobile, setIsMobile] = useState(false);

  const filtered = activeFilter === 'ALL'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  // Detect mobile screen sizes
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset slide index when category changes
  useEffect(() => {
    setSlideIndex(0);
  }, [activeFilter]);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePrev = (e) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
    }
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev + 1) % filtered.length);
    }
  };

  const renderLightbox = () => {
    if (selectedIdx === null) return null;

    const prevIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
    const nextIdx = (selectedIdx + 1) % filtered.length;

    return (
      <div className="rpw-lightbox-overlay" onClick={() => setSelectedIdx(null)}>
        {/* Close Button */}
        <button className="rpw-lightbox-close" onClick={() => setSelectedIdx(null)} aria-label="Close lightbox">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="rpw-lightbox-container">
          {/* Navigation Arrows */}
          <button className="rpw-lightbox-arrow rpw-lightbox-arrow-prev" onClick={handlePrev} aria-label="Previous image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>

          {/* Slider Content */}
          <div className="rpw-lightbox-slider">
            {/* Previous slide (dimmed & shifted left) */}
            <div className="rpw-lightbox-slide prev">
              <img src={filtered[prevIdx].src} alt={filtered[prevIdx].alt} className="rpw-lightbox-img" />
            </div>

            {/* Active slide */}
            <div className="rpw-lightbox-slide active" onClick={(e) => e.stopPropagation()}>
              <img src={filtered[selectedIdx].src} alt={filtered[selectedIdx].alt} className="rpw-lightbox-img" />
            </div>

            {/* Next slide (dimmed & shifted right) */}
            <div className="rpw-lightbox-slide next">
              <img src={filtered[nextIdx].src} alt={filtered[nextIdx].alt} className="rpw-lightbox-img" />
            </div>
          </div>

          <button className="rpw-lightbox-arrow rpw-lightbox-arrow-next" onClick={handleNext} aria-label="Next image">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Counter */}
        <div className="rpw-lightbox-counter">
          {selectedIdx + 1} of {filtered.length}
        </div>
      </div>
    );
  };

  if (isPage) {
    return (
      <div className="w-full bg-white">
        {/* Banner Section */}
        <section
          className="about-banner"
          style={{ 
            backgroundImage: "url('https://royalprintworld.com/wp-content/uploads/2022/07/p4-parallax-img1-e1657518942551.jpg')"
          }}
        >
          <div className="about-banner-overlay"></div>
          <h1 className="about-banner-title">PORTFOLIO</h1>
        </section>

        {/* Portfolio intro text */}
        <section className="portfolio-intro-section">
          <div className="portfolio-intro-container">
            <p className="portfolio-intro-text">
              At Royal Print World, our professional designs and dedicated team can help you generate outstanding<br className="hidden md:inline" />
              results and build a portfolio that sparkles with unique style. To establish our passion and commitment to<br className="hidden md:inline" />
              our work, we not only create high-quality visual content for our customers but also go above and beyond<br className="hidden md:inline" />
              by offering personalized solutions that enable them to stand out from their competition.
            </p>
            <p className="portfolio-intro-text">
              After having worked with over 300 clients of different sizes across the globe now our portfolio is full of real<br className="hidden md:inline" />
              examples of our work which is the best way to effectively convey a sense of passion and commitment. In<br className="hidden md:inline" />
              our experience, creating an outstanding portfolio takes time and dedication. That’s why we’ve assembled<br className="hidden md:inline" />
              a team of experienced designers and supportive people who are committed to delivering the quality work<br className="hidden md:inline" />
              needed to do so.
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="bg-white px-5 md:px-[120px] pb-[80px]">
          <div className="portfolio-filter-container">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`portfolio-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-style Image Grid */}
          <div className={`portfolio-masonry-grid ${
            filtered.length === 1 ? 'grid-cols-1-center' :
            filtered.length === 2 ? 'grid-cols-2-center' : ''
          }`}>
            {filtered.map((item, idx) => (
              <div
                key={`${activeFilter}-${item.src}`}
                className="portfolio-masonry-item group"
                style={{ animationDelay: `${idx * 80}ms` }}
                onClick={() => setSelectedIdx(idx)}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-auto block transition-transform duration-400 ease-in-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-transparent flex items-end p-4 transition-all duration-300 group-hover:bg-black/30">
                  <span className="text-white font-heading text-[11px] font-semibold tracking-widest uppercase opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox Rendering */}
        {renderLightbox()}
      </div>
    );
  }

  // Default: inline section used on home page
  const itemsPerSlide = isMobile ? 1 : 3;
  const maxIndex = Math.max(0, filtered.length - itemsPerSlide);

  const handleSlidePrev = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleSlideNext = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="portfolio" className="relative bg-[#5ec5d8] p-0 w-full overflow-hidden">
      <div className="w-full overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out" 
          style={{ 
            transform: `translateX(-${slideIndex * (100 / itemsPerSlide)}%)`,
            marginRight: '-6px' 
          }}
        >
          {filtered.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="flex-shrink-0 aspect-square cursor-pointer group"
              style={{ 
                width: `${100 / itemsPerSlide}%`, 
                paddingRight: '6px',
                boxSizing: 'border-box'
              }}
              onClick={() => setSelectedIdx(idx)}
            >
              <div className="w-full h-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover block transition-transform duration-400 ease-in-out group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Nav Buttons */}
      {filtered.length > itemsPerSlide && (
        <div className="absolute bottom-0 left-0 z-10 flex">
          <button 
            onClick={handleSlidePrev}
            className="w-[60px] h-[60px] bg-white border-r border-gray-200 flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
            aria-label="Previous slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <button 
            onClick={handleSlideNext}
            className="w-[60px] h-[60px] bg-white flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
            aria-label="Next slide"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      )}

      {/* Lightbox Rendering */}
      {renderLightbox()}
    </section>
  );
};

export default Portfolio;
