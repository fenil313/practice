import React, { useState, useRef } from 'react';
import '../styles/Slider3.css';

const images = [
   "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&h=300&fit=crop", 
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=300&fit=crop", 
  "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=500&h=300&fit=crop",   
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=300&fit=crop" 
];

const PaperWrapCarousel = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollNext = () => {
    if (containerRef.current && !isTransitioning) {
      setIsTransitioning(true);
      containerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
      }, 400);
    }
  };

  const scrollPrev = () => {
    if (containerRef.current && !isTransitioning) {
      setIsTransitioning(true);
      containerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
      setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
        setIsTransitioning(false);
      }, 400);
    }
  };

  return (
    <div className="paper-wrap-carousel">
      <div className="carousel-container">
        <div 
          className="carousel-viewport"
          ref={containerRef}
        >
          <div className="carousel-track">
            {/* Original images */}
            {images.map((img, index) => (
              <div key={`orig-${index}`} className="paper-slide">
                <img src={img} alt="" />
              </div>
            ))}
            {/* Duplicate for wrap effect */}
            {images.map((img, index) => (
              <div key={`dup-${index}`} className="paper-slide">
                <img src={img} alt="" />
              </div>
            ))}
          </div>
        </div>

        <button className="nav-prev" onClick={scrollPrev}>‹</button>
        <button className="nav-next" onClick={scrollNext}>›</button>
      </div>
    </div>
  );
};

export default PaperWrapCarousel;
