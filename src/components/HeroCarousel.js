import React, { useState, useEffect } from 'react';
import './HeroCarousel.css';

const HeroCarousel = ({ 
  slides = [], 
  autoplay = true, 
  autoplayInterval = 5000,
  showArrows = true,
  showDots = true,
  height = '600px'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (autoplay && !isHovered && slides.length > 1) {
      const interval = setInterval(() => {
        goToNext();
      }, autoplayInterval);

      return () => clearInterval(interval);
    }
  }, [autoplay, autoplayInterval, isHovered, slides.length, currentIndex]);

  // Navigation functions
  const goToPrevious = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Handle keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      goToPrevious();
    } else if (event.key === 'ArrowRight') {
      goToNext();
    }
  };

  // Default slides if none provided
  const defaultSlides = [
    {
      id: 1,
      backgroundImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1920&h=1080&fit=crop&q=80',
      title: 'Pure Ingredients',
      subtitle: 'Premium NAD+ sourced from the finest suppliers',
      ctaText: 'Learn More',
      ctaLink: '#ingredients',
      overlayPosition: 'center-left',
      textColor: 'white',
      overlayOpacity: 0.8
    },
    {
      id: 2,
      backgroundImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&h=1080&fit=crop&q=80',
      title: 'Third-Party Tested',
      subtitle: 'Rigorous quality control and independent verification',
      ctaText: 'View Results',
      ctaLink: '#testing',
      overlayPosition: 'center-right',
      textColor: 'white',
      overlayOpacity: 0.7
    },
    {
      id: 3,
      backgroundImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop&q=80',
      title: 'Clinically Proven Energy Support',
      subtitle: 'Backed by 20+ clinical studies and research',
      ctaText: 'See Research',
      ctaLink: '#research',
      overlayPosition: 'center',
      textColor: 'white',
      overlayOpacity: 0.75
    },
    {
      id: 4,
      backgroundImage: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&h=1080&fit=crop&q=80',
      title: 'Supports Cellular Repair',
      subtitle: 'Promotes healthy aging and cellular regeneration',
      ctaText: 'Shop Now',
      ctaLink: '#shop',
      overlayPosition: 'bottom-left',
      textColor: 'white',
      overlayOpacity: 0.8
    }
  ];

  const carouselSlides = slides.length > 0 ? slides : defaultSlides;

  if (carouselSlides.length === 0) {
    return <div className="hero-carousel-empty">No slides to display</div>;
  }

  const currentSlide = carouselSlides[currentIndex];

  return (
    <div 
      className="hero-carousel"
      style={{ height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Hero image carousel"
    >
      {/* Main carousel container */}
      <div className="hero-carousel-container">
        {/* Navigation arrows */}
        {showArrows && carouselSlides.length > 1 && (
          <>
            <button 
              className="hero-arrow hero-arrow-left"
              onClick={goToPrevious}
              aria-label="Previous slide"
              disabled={isTransitioning}
            >
              ‹
            </button>
            <button 
              className="hero-arrow hero-arrow-right"
              onClick={goToNext}
              aria-label="Next slide"
              disabled={isTransitioning}
            >
              ›
            </button>
          </>
        )}

        {/* Background image slides */}
        <div className="hero-slides">
          {carouselSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero-slide ${index === currentIndex ? 'active' : ''}`}
              style={{
                backgroundImage: `url(${slide.backgroundImage})`,
                opacity: index === currentIndex ? 1 : 0,
                zIndex: index === currentIndex ? 2 : 1
              }}
            >
              {/* Overlay content */}
              <div 
                className={`hero-overlay hero-overlay-${slide.overlayPosition || 'center'}`}
                style={{
                  backgroundColor: `rgba(0, 0, 0, ${slide.overlayOpacity || 0.6})`,
                  color: slide.textColor || 'white'
                }}
              >
                <div className="hero-content">
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  {slide.ctaText && (
                    <button 
                      className="hero-cta"
                      onClick={() => {
                        if (slide.ctaLink) {
                          document.querySelector(slide.ctaLink)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {slide.ctaText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slide counter */}
        <div className="hero-counter">
          {currentIndex + 1} / {carouselSlides.length}
        </div>

        {/* Progress bar */}
        <div className="hero-progress">
          <div 
            className="hero-progress-bar"
            style={{
              width: `${((currentIndex + 1) / carouselSlides.length) * 100}%`,
              transition: 'width 0.5s ease'
            }}
          />
        </div>
      </div>

      {/* Pagination dots */}
      {showDots && carouselSlides.length > 1 && (
        <div className="hero-dots">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              disabled={isTransitioning}
            />
          ))}
        </div>
      )}

      {/* Play/Pause indicator */}
      {autoplay && (
        <div className="hero-autoplay-indicator">
          {isHovered ? '⏸️' : '▶️'}
        </div>
      )}
    </div>
  );
};

export default HeroCarousel;
