import React, { useState } from "react";
import "../styles/Slider5.css";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700",
  },
  {
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700",
  },
  {
    img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=700",
  },
  {
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=700",
  },
  {
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
  },
];

const Carousal5 = () => {
  const [active, setActive] = useState(0);

  const next = () =>
    setActive((prev) => (prev + 1) % slides.length);

  const prev = () =>
    setActive((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="radial-carousel">
      <div className="radial-stage">
        {/* MAIN IMAGE */}
        <div className="main-circle">
          <div
            className="image"
            style={{ backgroundImage: `url(${slides[active].img})` }}
          />
        </div>

        {/* ORBITING IMAGES */}
        <div className="orbit">
          {slides.map((slide, index) => {
            if (index === active) return null;

            const angle =
              (360 / (slides.length - 1)) *
              (index > active ? index - 1 : index);

            return (
              <div
                key={index}
                className="orbit-item"
                style={{ "--angle": `${angle}deg` }}
                onClick={() => setActive(index)}
              >
                <div
                  className="thumb"
                  style={{ backgroundImage: `url(${slide.img})` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* BUTTONS UNDER */}
      <div className="controls">
        <button onClick={prev}>Prev</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
};

export default Carousal5;
