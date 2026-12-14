import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CrewWelfareIntro from '../CrewWelfareIntro';
import AutoImageCarousel from '../AutoImageCarousel';
import TestimonialSection from '../TestimonialSection';
import BlogSection from '../BlogSection';
import FaqSection from '../FaqSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function AnchorIcon() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="5" r="2.5" />
      <line x1="12" y1="7.5" x2="12" y2="21" />
      <line x1="8.5" y1="11" x2="15.5" y2="11" />
      <path d="M5 14a7 7 0 0 0 14 0" />
      <polyline points="3 16 5 14 7 16" />
      <polyline points="17 16 19 14 21 16" />
    </svg>
  );
}

function CrewWelfareSupportPage() {
  const [data, setData] = useState(() => getCachedData('/crew-welfare-support'));
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/crew-welfare-support')
        .then((result) => {
          if (!result || !result.banner) {
            setError(true);
            return;
          }
          setData(result);
        })
        .catch((err) => {
          console.error('Crew Welfare Support API Error:', err);
          setError(true);
        });
    }
  }, [data]);

  if (error) {
    return (
      <main className="status-screen">
        Crew Welfare Support page ka data load nahi hua. WP API aur page slug check karein.
      </main>
    );
  }

  if (!data || !data.banner) {
    return (
      <main className="page-skeleton">
        <div className="skeleton-inner-banner"></div>
      </main>
    );
  }

  const { banner, intro, gallery, testimonial, blogs, faq } = data;

  return (
    <main className="page-transition">
      {/* Crew Welfare Support Hero Banner */}
      <section className="cws-banner">
        {banner.image && (
          <img
            src={banner.image}
            alt={banner.heading || data.page_title}
            className="cws-banner-bg"
          />
        )}

        <div className="cws-banner-overlay"></div>

        <div className="cws-banner-content">
          <div className="cws-banner-icon">
            {banner.icon ? (
              <img src={banner.icon} alt="" aria-hidden="true" />
            ) : (
              <AnchorIcon />
            )}
          </div>

          <h1 className="cws-banner-title">
            {banner.heading || data.page_title}
          </h1>

          <nav className="cws-banner-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{banner.breadcrumb_home || 'Home'}</Link>
            <span className="cws-breadcrumb-sep">|</span>
            <span>{banner.breadcrumb_label || data.page_title}</span>
          </nav>
        </div>
      </section>

      {/* Centered Crew Welfare Support Intro Section */}
      <CrewWelfareIntro intro={intro} />

      {/* Auto-Scrolling Staggered Image Carousel */}
      <AutoImageCarousel images={gallery} speed={30} />

      {/* Reusable Testimonial Section */}
      <TestimonialSection testimonial={testimonial} />

       {/* Reusable Blog Section */}
      <BlogSection blogs={blogs} />
      
      {/* Reusable FAQ Section */}
      <FaqSection faq={data.faq} />
    </main>
  );
}

export default CrewWelfareSupportPage;