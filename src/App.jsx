import React, { useState, useEffect } from "react";
import "./App.css";

const images = [
  { src: "https://picsum.photos/id/1015/900/500", alt: "River valley" },
  { src: "https://picsum.photos/id/1018/900/500", alt: "Mountain range" },
  { src: "https://picsum.photos/id/1025/900/500", alt: "Pug resting" },
  { src: "https://picsum.photos/id/1043/900/500", alt: "Coastal view" },
];

function ImageCarousel({ images, interval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () =>
    setCurrentIndex((prev) => (prev + 1) % images.length);

  const prevImage = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  // Auto-rotation: start interval, clear it on unmount / index change
  useEffect(() => {
    const timer = setInterval(nextImage, interval);
    return () => clearInterval(timer);
  }, [currentIndex, interval]);

  return (
    <div className="carousel">
      <img
        className="carousel-image"
        src={images[currentIndex].src}
        alt={images[currentIndex].alt}
      />
      <button className="nav prev" onClick={prevImage} aria-label="Previous image">
        &#10094;
      </button>
      <button className="nav next" onClick={nextImage} aria-label="Next image">
        &#10095;
      </button>
      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === currentIndex ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="App">
      <h2>Image Carousel</h2>
      <ImageCarousel images={images} />
    </div>
  );
}