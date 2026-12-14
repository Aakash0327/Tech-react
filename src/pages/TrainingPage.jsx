import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TestimonialSection from '../TestimonialSection';
import BlogSection from '../BlogSection';
import FaqSection from '../FaqSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function TrainingPage() {
  const [data, setData] = useState(() => getCachedData('/training'));

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/training')
        .then((result) => setData(result))
        .catch((err) => console.error('Training API Error:', err));
    }
  }, [data]);

  if (!data || !data.banner) {
    return (
      <main className="page-skeleton">
        <div className="skeleton-inner-banner"></div>
      </main>
    );
  }

  const { banner, training_services, testimonial, blogs } = data;
  const serviceItems = training_services?.items || [];

  return (
    <main className="page-transition">
      {/* Training Inner Page Quote Banner */}
      <section className="inner-banner">
        {banner.image && (
          <img
            src={banner.image}
            alt={banner.breadcrumb_label || data.page_title}
            className="inner-banner-bg"
          />
        )}

        <div className="inner-banner-overlay"></div>

        <div className="inner-banner-content">
          {banner.quote && (
            <h1 className="inner-banner-quote">{banner.quote}</h1>
          )}

          {banner.author && (
            <p className="inner-banner-author">
              <span className="author-dash" aria-hidden="true"></span>
              <span>{banner.author}</span>
              <span className="author-dash" aria-hidden="true"></span>
            </p>
          )}
        </div>

        <nav className="inner-banner-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">{banner.breadcrumb_home || 'Home'}</Link>
          <span className="breadcrumb-sep">|</span>
          <span>{banner.breadcrumb_label || data.page_title}</span>
        </nav>
      </section>

      {/* Training Services CPT Section */}
      {serviceItems.length > 0 && (
        <section className="ts-section">
          <div className="ts-container">
            <h2 className="ts-heading">
              {training_services?.heading || 'Training Services'}
            </h2>

            <div className="ts-grid">
              {serviceItems.map((item) => (
                <article key={item.id} className="ts-card">
                  <div className="ts-img-wrap">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="ts-img"
                      />
                    ) : (
                      <div className="ts-img-placeholder" />
                    )}
                  </div>

                  <div className="ts-body">
                    <h3 className="ts-title">{item.title}</h3>
                    <p className="ts-desc">{item.description}</p>

                    {item.button_link ? (
                      <a href={item.button_link} className="ts-pill-btn">
                        <span>{item.button_text || 'Learn More'}</span>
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
                          <line x1="4" y1="12" x2="20" y2="12"></line>
                          <polyline points="14 6 20 12 14 18"></polyline>
                        </svg>
                      </a>
                    ) : (
                      <Link
                        to={`/training/${item.slug}`}
                        className="ts-pill-btn"
                      >
                        <span>{item.button_text || 'Learn More'}</span>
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
                          <line x1="4" y1="12" x2="20" y2="12"></line>
                          <polyline points="14 6 20 12 14 18"></polyline>
                        </svg>
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reusable Sections */}
      <TestimonialSection testimonial={testimonial} />
      <BlogSection blogs={blogs} />
      <FaqSection />
    </main>
  );
}

export default TrainingPage;