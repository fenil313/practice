import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "../styles/Slider1.css";
import Carousal2 from "./Carousal2";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200",
    title: "Mountain Adventure",
    desc: "Explore the serene mountain landscapes."
  },
  {
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
    title: "City Lights",
    desc: "Discover vibrant city life at night."
  },
  {
    img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1200",
    title: "Workspace Vibes",
    desc: "Modern workspaces for creativity."
  },
  {
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    title: "Beach Sunset",
    desc: "Relax and unwind with ocean views."
  }
];

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1600 },
    items: 1
  },
  desktop: {
    breakpoint: { max: 1600, min: 1024 },
    items: 1
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 1
  },
  mobile: {
    breakpoint: { max: 768, min: 0 },
    items: 1
  }
};

const Carousal = () => {
  return (
    <div className="stylish-slider">
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={4000}
        keyBoardControl={true}
        showDots={true}
        arrows={false}
      >
        {slides.map((slide, index) => (
          <div className="slide-card" key={index}>
            <img src={slide.img} alt={slide.title} />
            <div className="overlay">
              <h3>{slide.title}</h3>
              <p>{slide.desc}</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Carousal;
