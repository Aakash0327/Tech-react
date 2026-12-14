import { useEffect, useState } from 'react';

function TestimonialSection({ testimonial }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  const items = testimonial?.items || [];

  // Screen size ke hisaab se 3 / 2 / 1 cards show karein
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 680) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1080) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  const maxIndex = Math.max(0, items.length - visibleCards);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  if (!testimonial || items.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const totalDots = maxIndex + 1;

  return (
    <section
      id="testimonials"
      className="testimonial-section"
      style={{
        backgroundImage: testimonial.bg_image
          ? `url(${testimonial.bg_image})`
          : 'none',
      }}
    >
      <div className="testimonial-overlay"></div>

      <div className="testimonial-container">
        {/* Left Column: Heading & Glass Button */}
        <div className="testimonial-left">
          {testimonial.sub_heading && (
            <span className="testimonial-label">{testimonial.sub_heading}</span>
          )}

          {testimonial.heading && (
            <h2 className="testimonial-heading">{testimonial.heading}</h2>
          )}

          {testimonial.button_text && (
            <a
              href={testimonial.button_link || '#contact'}
              className="testimonial-pill-btn"
            >
              <span>{testimonial.button_text}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          )}
        </div>

        {/* Right Column: Cards Slider + Bottom Controls */}
        <div className="testimonial-right">
          <div className="testimonial-viewport">
            <div
              className="testimonial-track"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
              }}
            >
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="testimonial-slide"
                  style={{ flex: `0 0 ${100 / visibleCards}%` }}
                >
                  <div className="testimonial-card">
                    <div className="testimonial-quote-icon" aria-hidden="true">
                      <svg
                        width="32"
                        height="26"
                        viewBox="0 0 36 28"
                        fill="currentColor"
                      >
                        <path d="M15.4 0C7.1 2.2 1.8 8.7 1.8 17.5c0 6.1 3.7 10.5 8.8 10.5 4.4 0 7.7-3.2 7.7-7.4 0-4.1-3-7.1-6.9-7.1-.9 0-1.9.2-2.5.5.8-4.5 4.1-8 8.3-9.5L15.4 0zm18.7 0C25.8 2.2 20.5 8.7 20.5 17.5c0 6.1 3.7 10.5 8.8 10.5 4.4 0 7.7-3.2 7.7-7.4 0-4.1-3-7.1-6.9-7.1-.9 0-1.9.2-2.5.5.8-4.5 4.1-8 8.3-9.5L34.1 0z" />
                      </svg>
                    </div>

                    <p className="testimonial-text">{item.review}</p>

                    <div className="testimonial-author">
                      <h4>{item.name}</h4>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation Bar: Left Arrows & Right Pink Pill Dots */}
          <div className="testimonial-controls">
            <div className="testimonial-arrows">
              <button
                type="button"
                className="testimonial-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
              </button>

              <button
                type="button"
                className="testimonial-arrow-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>

            {totalDots > 1 && (
              <div className="testimonial-dots">
                {Array.from({ length: totalDots }).map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    className={`testimonial-dot ${
                      currentIndex === dotIdx ? 'active' : ''
                    }`}
                    onClick={() => setCurrentIndex(dotIdx)}
                    aria-label={`Slide ${dotIdx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;