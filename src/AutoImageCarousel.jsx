function AutoImageCarousel({ images = [], speed = 32 }) {
  if (!images || images.length === 0) return null;

  const loopImages = [...images, ...images];

  return (
    <section className="auto-gallery-section" aria-label="Image Gallery">
      <div className="auto-gallery-viewport">
        <div
          className="auto-gallery-track"
          style={{ '--carousel-duration': `${speed}s` }}
        >
          {loopImages.map((img, index) => {
            const isTallCard = index % 2 === 1;
            const imgSrc = typeof img === 'string' ? img : img.url;
            const imgAlt =
              typeof img === 'string'
                ? `Gallery slide ${index + 1}`
                : img.alt || `Gallery slide ${index + 1}`;

            return (
              <div
                key={index}
                className={`auto-gallery-card ${
                  isTallCard ? 'card-tall' : 'card-short'
                }`}
              >
                <img
                  src={imgSrc}
                  alt={imgAlt}
                  className="auto-gallery-img"
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AutoImageCarousel;