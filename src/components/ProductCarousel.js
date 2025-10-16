import React, { useState, useEffect } from 'react';
import './ProductCarousel.css';

const ProductCarousel = ({ 
  images = [], 
  autoplay = true, 
  autoplayInterval = 4000,
  showArrows = true,
  showDots = true 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (autoplay && !isHovered && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
      }, autoplayInterval);

      return () => clearInterval(interval);
    }
  }, [autoplay, autoplayInterval, isHovered, images.length]);

  // Navigation functions
  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? images.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === images.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Handle keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      goToPrevious();
    } else if (event.key === 'ArrowRight') {
      goToNext();
    }
  };

  // Default images if none provided
  const defaultImages = [
    {
      src: '/api/placeholder/400/300',
      alt: 'NAD+ Product Bottle',
      title: 'NAD+ Supplement Bottle'
    },
    {
      src: '/api/placeholder/400/300',
      alt: 'NAD+ Lifestyle Image',
      title: 'Healthy Lifestyle'
    },
    {
      src: '/api/placeholder/400/300',
      alt: 'NAD+ Ingredients',
      title: 'Pure Ingredients'
    },
    {
      src: '/api/placeholder/400/300',
      alt: 'NAD+ Lab Testing',
      title: 'Third-Party Tested'
    },
    {
      src: '/api/placeholder/400/300',
      alt: 'NAD+ Benefits',
      title: 'Health Benefits'
    }
  ];

  const carouselImages = images.length > 0 ? images : defaultImages;

  if (carouselImages.length === 0) {
    return <div className="carousel-empty">No images to display</div>;
  }

  return (
    <div 
      className="product-carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Product image carousel"
    >
      {/* Main carousel container */}
      <div className="carousel-container">
        {/* Navigation arrows */}
        {showArrows && carouselImages.length > 1 && (
          <>
            <button 
              className="carousel-arrow carousel-arrow-left"
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              ‹
            </button>
            <button 
              className="carousel-arrow carousel-arrow-right"
              onClick={goToNext}
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}

        {/* Image slides */}
        <div className="carousel-slides">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
              style={{
                transform: `translateX(${(index - currentIndex) * 100}%)`
              }}
            >
              <div className="carousel-image-container">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="carousel-image"
                  loading={index === currentIndex ? 'eager' : 'lazy'}
                />
                {image.title && (
                  <div className="carousel-image-title">
                    {image.title}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Image counter */}
        <div className="carousel-counter">
          {currentIndex + 1} / {carouselImages.length}
        </div>
      </div>

      {/* Pagination dots */}
      {showDots && carouselImages.length > 1 && (
        <div className="carousel-dots">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Play/Pause indicator */}
      {autoplay && (
        <div className="carousel-autoplay-indicator">
          {isHovered ? '⏸️' : '▶️'}
        </div>
      )}
    </div>
  );
};

export default ProductCarousel;
