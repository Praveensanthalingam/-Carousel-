import { useState, useEffect, useCallback } from "react";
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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div className="carousel-slide" key={image.src || index}>
              <img src={image.src} alt={image.alt || `Slide ${index + 1}`} />
              {image.caption && (
                <div className="carousel-caption">{image.caption}</div>
              )}
            </div>
          ))}
        </div>

        {totalSlides > 1 && (
          <>
            <button
              type="button"
              className="carousel-btn prev"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              &#10094;
            </button>
            <button
              type="button"
              className="carousel-btn next"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              &#10095;
            </button>
          </>
        )}
      </div>

      <div className="carousel-footer">
        <div className="carousel-dots">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>

        <div className="carousel-controls">
          <span className="carousel-counter">
            {currentIndex + 1} / {totalSlides}
          </span>
          {totalSlides > 1 && (
            <button
              type="button"
              className="carousel-toggle"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
            >
              {isAutoPlaying ? "Pause" : "Play"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImageCarousel;
