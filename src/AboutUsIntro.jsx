function AboutUsIntro({ intro }) {
  if (
    !intro ||
    (!intro.image &&
      !intro.heading_highlight &&
      !intro.heading_main &&
      !intro.content)
  ) {
    return null;
  }

  return (
    <section className="about-intro-section">
      <div className="about-intro-container">
        {/* Left Column: Portrait Image + Optional Pink Pill Badge */}
        <div className="about-intro-media">
          {intro.image && (
            <div className="about-intro-img-wrap">
              {intro.badge && (
                <span className="about-intro-badge">{intro.badge}</span>
              )}
              <img
                src={intro.image}
                alt={
                  intro.heading_highlight ||
                  intro.heading_main ||
                  'About Phoenix Superyacht Training'
                }
                className="about-intro-img"
                loading="lazy"
              />
            </div>
          )}
        </div>

        {/* Right Column: Sub-heading, Two-Tone Heading, Text & Offers List */}
        <div className="about-intro-content">
          {intro.sub_heading && (
            <span className="about-intro-sub">{intro.sub_heading}</span>
          )}

          {(intro.heading_highlight || intro.heading_main) && (
            <h2 className="about-intro-heading">
              {intro.heading_highlight && (
                <span className="about-intro-heading-pink">
                  {intro.heading_highlight}
                </span>
              )}
              {intro.heading_main && (
                <span className="about-intro-heading-dark">
                  {intro.heading_main}
                </span>
              )}
            </h2>
          )}

          {intro.content && (
            <div
              className="about-intro-text"
              dangerouslySetInnerHTML={{ __html: intro.content }}
            />
          )}

          {intro.offers_title && (
            <h3 className="about-intro-offers-title">{intro.offers_title}</h3>
          )}

          {intro.offers_list && intro.offers_list.length > 0 && (
            <ul className="about-intro-offers-list">
              {intro.offers_list.map((item, index) => (
                <li key={index} className="about-intro-offer-item">
                  <span className="about-offer-arrow" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default AboutUsIntro;