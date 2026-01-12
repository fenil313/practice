import React, { useRef, useState } from "react";
import "../styles/Slider4.css";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700",
    color: "#ffb703",
  },
  {
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700",
    color: "#8ecae6",
  },
  {
    img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=700",
    color: "#fb8500",
  },
  {
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=700",
    color: "#219ebc",
  },
];

const Carousal4 = () => {
  const viewportRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  const slideWidth = 300;

  const move = (dir) => {
    if (isMoving) return;
    setIsMoving(true);

    viewportRef.current.scrollBy({
      left: dir * slideWidth,
      behavior: "smooth",
    });

    setTimeout(() => {
      setIndex((prev) => (prev + dir + slides.length) % slides.length);
      setIsMoving(false);
    }, 600);
  };

  return (
    <div
      className="circle-carousel"
      style={{ "--accent": slides[index].color }}
    >
      <div className="viewport" ref={viewportRef}>
        <div className="track">
          {[...slides, ...slides].map((slide, i) => {
            const active = i % slides.length === index;
            return (
              <div className={`slide ${active ? "active" : ""}`} key={i}>
                <div
                  className="image-circle"
                  style={{ backgroundImage: `url(${slide.img})` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* CIRCULAR CONTROLS */}
      <div className="circle-controls">
        <button onClick={() => move(-1)}>‹</button>
        <button onClick={() => move(1)}>›</button>
      </div>
    </div>
  );
};

export default Carousal4;
