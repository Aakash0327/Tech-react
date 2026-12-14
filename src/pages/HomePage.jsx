import { useEffect, useState } from 'react';
import TestimonialSection from '../TestimonialSection';
import BlogSection from '../BlogSection';
import FaqSection from '../FaqSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function HomePage() {
  const [data, setData] = useState(() => getCachedData('/homepage'));

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/homepage')
        .then((result) => setData(result))
        .catch((err) => console.error('Homepage API Error:', err));
    }
  }, [data]);

  // First-time cold load par "Loading..." text ki jagah clean subtle shimmer
  if (!data) {
    return (
      <main className="page-skeleton">
        <div className="skeleton-hero"></div>
      </main>
    );
  }

  const rawOffersHeading = (data.training_offers_heading || '').trim();
  const headingWords = rawOffersHeading ? rawOffersHeading.split(/\s+/) : [];
  const firstWord = headingWords[0] || '';
  const remainingHeading = headingWords.slice(1).join(' ');
  
  return (
    <main>
      {/* Full-Width Hero Banner */}
      <section className="hero-banner">
        {data.hero_image && (
          <img
            src={data.hero_image}
            alt={data.hero_title || 'Hero Banner'}
            className="hero-bg-img"
          />
        )}
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div className="hero-content">
            <h1>{data.hero_title}</h1>
            <p>{data.hero_subtitle}</p>
            <a href="#services" className="hero-btn">
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-grid">
          <div className="about-content">
            <span className="about-tag">Who We Are</span>
            <h2>About Us</h2>
            <p>{data.about_text}</p>
          </div>

          {data.about_image && (
            <div className="about-image-wrap">
              <img src={data.about_image} alt="About Us" />
            </div>
          )}
        </div>
      </section>

      {/* Dynamic Services Section */}
      <section id="services" className="services-section">
        <div className="services-container">
          <div className="services-header">
            <span className="about-tag">{data.service_sub_heading}</span>
            <h2>{data.service_heading}</h2>
          </div>

          <div className="services-grid">
            {data.services &&
              data.services.map((service) => (
                <div key={service.id} className="service-card">
                  {service.image && (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-img"
                    />
                  )}
                  <div className="service-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Full-Width Video Banner Section */}
      <section className="video-section">
        {data.video && (
          <video
            className="video-bg"
            src={data.video}
            autoPlay
            loop
            muted
            playsInline
          />
        )}
        <div className="video-overlay"></div>
        <div className="video-container">
          <div className="video-content">
            <h2>{data.video_heading}</h2>
            <p>{data.video_sub_heading}</p>

            {data.video_button && (
              <a
                href={data.video_button_link || '#'}
                className="video-pill-btn"
              >
                <span>{data.video_button}</span>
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
        </div>
      </section>

      {/* Training Offers Section */}
      <section id="offers" className="offers-section">
        <div className="offers-container">
          <div className="offers-left">
            {rawOffersHeading && (
              <h2>
                <span className="pink-accent">{firstWord}</span>
                {remainingHeading}
              </h2>
            )}

            {data.training_offers_content && (
              <p>{data.training_offers_content}</p>
            )}

            {data.training_offers_button && (
              <a
                href={data.training_offers_button_link || '#contact'}
                className="offers-pill-btn"
              >
                <span>{data.training_offers_button}</span>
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

          <div className="offers-grid">
            {data.training_offers_info &&
              data.training_offers_info.map((item, index) => (
                <div key={index} className="offer-item">
                  {item.info_icon && (
                    <img
                      src={item.info_icon}
                      alt={item.info_heading || 'Offer Icon'}
                      className="offer-item-icon"
                    />
                  )}
                  <h3>{item.info_heading}</h3>
                  <p>{item.info_content}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Association Logos Slider */}
      {data.association_info && data.association_info.length > 0 && (
        <section className="association-section">
          {data.association_heading && (
            <h2 className="association-heading">{data.association_heading}</h2>
          )}

          <div className="association-marquee">
            <div className="association-track">
              {[0, 1].map((groupIndex) => (
                <div
                  key={groupIndex}
                  className="association-group"
                  aria-hidden={groupIndex === 1}
                >
                  {data.association_info.map((item, idx) => (
                    <div
                      key={`${groupIndex}-${idx}`}
                      className="association-logo-item"
                    >
                      <img
                        src={item.association_image}
                        alt={`Association Partner ${idx + 1}`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials & Blogs */}
      <TestimonialSection testimonial={data.testimonial} />
      <BlogSection blogs={data.blogs} />
    </main>
  );
}

export default HomePage;