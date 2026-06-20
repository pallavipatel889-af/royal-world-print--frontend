import React, { useState, useEffect, useRef } from 'react';

const slidesData = [
  { image: '/images/288165891_391855889654233_1150823127448048691_n-1-1-1.png' },
  { image: '/images/Kent-Street-Studio-online-photo-printing.webp' },
  { image: '/images/4492561.jpg' },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slidesData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slidesData.length) % slidesData.length);
  };

  useEffect(() => {
    // Auto rotate every 5 seconds
    timeoutRef.current = setInterval(nextSlide, 5000);

    return () => {
      if (timeoutRef.current) {
        clearInterval(timeoutRef.current);
      }
    };
  }, []);

  // Reset timer on manual navigation
  const handleManualNext = () => {
    if (timeoutRef.current) clearInterval(timeoutRef.current);
    nextSlide();
    timeoutRef.current = setInterval(nextSlide, 5000);
  };

  const handleManualPrev = () => {
    if (timeoutRef.current) clearInterval(timeoutRef.current);
    prevSlide();
    timeoutRef.current = setInterval(nextSlide, 5000);
  };

  const handleDotClick = (idx) => {
    if (timeoutRef.current) clearInterval(timeoutRef.current);
    setCurrentIndex(idx);
    timeoutRef.current = setInterval(nextSlide, 5000);
  };

  return (
    <section id="home" className="relative h-[400px] md:h-[550px] lg:h-[90vh] lg:min-h-[700px] w-full overflow-hidden bg-[#0d1017]">
      {/* Background Slides */}
      {slidesData.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full flex items-center transition-opacity duration-500 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Background image with Ken Burns zoom scale */}
            <div
              className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-[5000ms] ease-out ${isActive ? 'scale-108' : 'scale-100'}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            {/* Subtle dark overlay for depth */}
            <div className="absolute inset-0 bg-black/20 z-[1]" />
          </div>
        );
      })}


    </section>
  );
};

export default Hero;
