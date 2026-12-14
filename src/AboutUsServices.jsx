function AboutUsServices({ items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="about-services-section">
      <div className="about-services-container">
        <div className="about-services-grid">
          {items.map((item, index) => (
            <div key={index} className="about-service-item">
              {item.icon && (
                <div className="about-service-icon">
                  <img
                    src={item.icon}
                    alt={item.title || `Service ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              )}

              <div className="about-service-body">
                {item.title && (
                  <h3 className="about-service-title">{item.title}</h3>
                )}

                {item.description && (
                  <div
                    className="about-service-desc"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutUsServices;