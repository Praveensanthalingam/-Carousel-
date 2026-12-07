# Ex05 Image Carousel
## Date:07-12-2026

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
index.html
```
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ex.05 — Image Carousel in React using Hooks</title>
  </head>
  <body style="margin: 0;">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

package.json
```
{
  "name": "ex05-image-carousel",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.0"
  }
}
```
vite.config.js
```
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
});
```
main.jsx
```
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```
ImageCarousel.jsx
```
mport { useState, useEffect, useCallback } from "react";
import "./ImageCarousel.css";
/**
 * Reusable image carousel built with React hooks (useState, useEffect, useCallback).
 */
function ImageCarousel({ images = [], autoPlayInterval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const totalSlides = images.length;
  const nextSlide = useCallback(() => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);
  const prevSlide = useCallback(() => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };
  useEffect(() => {
    if (!isAutoPlaying || isHovered || totalSlides <= 1) return;
    const timer = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, totalSlides, autoPlayInterval, nextSlide]);
  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  };
  if (totalSlides === 0) {
    return <p className="carousel-empty">No images available.</p>;
  }
  return (
    <div
      className="carousel"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Image Carousel"
      onKeyDown={handleKeyDown}
```

## OUTPUT

<img width="1917" height="1176" alt="image" src="https://github.com/user-attachments/assets/a2729682-6173-4ed3-9ffa-aad369a9b00b" />
<img width="1317" height="825" alt="image" src="https://github.com/user-attachments/assets/43317b56-cf8b-4e4b-91e2-de78a1320870" />
<img width="1042" height="727" alt="image" src="https://github.com/user-attachments/assets/2412b9c1-26ef-4b70-8493-d7077d1c8b26" />
<img width="1180" height="916" alt="image" src="https://github.com/user-attachments/assets/9eff0137-6e87-4eeb-996a-64e6b40821e4" />



## RESULT
The program for creating Image Carousel using React is executed successfully.
