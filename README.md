# Ex05 Image Carousel
## Date:02.12.2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
## App.jsx
```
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
```
## App.css
```
.App {
  text-align: center;
  font-family: Arial, sans-serif;
}

.carousel {
  position: relative;
  width: 100%;
  max-width: 700px;
  margin: 20px auto;
  overflow: hidden;
  border-radius: 8px;
}

.carousel-image {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}

.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  border: none;
  font-size: 24px;
  padding: 10px 14px;
  cursor: pointer;
}

.nav:hover {
  background: rgba(0, 0, 0, 0.8);
}

.prev { left: 10px; }
.next { right: 10px; }

.dots {
  position: absolute;
  bottom: 12px;
  width: 100%;
  text-align: center;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin: 0 4px;
  background: #ccc;
  border-radius: 50%;
  cursor: pointer;
}

.dot.active {
  background: #fff;
}
```

## OUTPUT

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
## RESULT
The program for creating Image Carousel using React is executed successfully.# Ex05-Image-Carousel
