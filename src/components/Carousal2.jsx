import React, { useState, useEffect } from 'react';
import '../styles/Slider2.css';

const travelImages = [
   "https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=1200&h=700",
  "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=1200&h=700",
  "https://images.pexels.com/photos/2983102/pexels-photo-2983102.jpeg?auto=compress&cs=tinysrgb&w=1200&h=700",
  "https://images.pexels.com/photos/459301/pexels-photo-459301.jpeg?auto=compress&cs=tinysrgb&w=1200&h=700",
  "https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1200&h=700"
];


const Carousal2 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % travelImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="netflix-slider">
      <div className="main-image">
        <img 
          src={travelImages[currentIndex]} 
          alt="Main" 
          style={{ 
            transform: `scale(${1 + currentIndex * 0.02})`
          }}
        />
        <div className="gradient-overlay" />
      </div>

      {/* NETFLIX THUMBNAIL NAVIGATION */}
      <div className="thumbnail-nav">
        {travelImages.map((img, index) => (
          <div
            key={index}
            className={`thumb ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            <img 
              src={img} 
              alt={`Thumb ${index}`} 
            />
            <div className="thumb-glow" />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        className="nav-prev" 
        onClick={() => setCurrentIndex((prev) => (prev - 1 + travelImages.length) % travelImages.length)}
      >
        ‹
      </button>
      <button 
        className="nav-next" 
        onClick={() => setCurrentIndex((prev) => (prev + 1) % travelImages.length)}
      >
        ›
      </button>
    </div>
  );
};

export default Carousal2;
