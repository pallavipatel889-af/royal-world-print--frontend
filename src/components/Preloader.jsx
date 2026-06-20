import React, { useEffect, useState } from 'react';

const Preloader = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Start exit transition after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500); // Small initial delay to show the logo

    // Fully hide/remove component after 1.5s (0.5s initial delay + 1s slide animation)
    const hideTimer = setTimeout(() => {
      setIsHidden(true);
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div className={`rpw-preloader ${isLoaded ? 'rpw-preloader--loaded' : ''}`}>
      <div className="rpw-preloader-inner">
        {/* Modern Creative Print/Crown logo representation */}
        <div className="rpw-preloader-logo-wrap">
          <svg
            className="rpw-preloader-svg"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Hexagon with glowing gradient */}
            <path
              d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5L50 5Z"
              stroke="url(#preloader-glow)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="rpw-preloader-hexagon"
            />
            {/* Elegant stylized Crown / Print mark */}
            <path
              d="M30 60 L35 40 L50 52 L65 40 L70 60 Z"
              fill="url(#preloader-gold-grad)"
              className="rpw-preloader-crown"
            />
            <circle cx="50" cy="35" r="4" fill="#ffd250" />
            <circle cx="33" cy="37" r="3" fill="#ffd250" />
            <circle cx="67" cy="37" r="3" fill="#ffd250" />
            
            {/* Gradients */}
            <defs>
              <linearGradient id="preloader-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="preloader-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#ffd250" />
              </linearGradient>
            </defs>
          </svg>
          <h2 className="rpw-preloader-title">ROYAL PRINT WORLD</h2>
          <p className="rpw-preloader-subtitle">Finest Creative & Printing Solutions</p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
