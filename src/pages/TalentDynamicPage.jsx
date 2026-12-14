import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TalentDynamicsIntro from '../TalentDynamicsIntro';
import AutoImageCarousel from '../AutoImageCarousel';
import TalentDynamicsHighlight from '../TalentDynamicsHighlight';
import BlogSection from '../BlogSection';
import FaqSection from '../FaqSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function TalentDynamicsPage() {
  const [data, setData] = useState(() => getCachedData('/talent-dynamic'));
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/talent-dynamic')
        .then((result) => {
          if (!result || !result.banner) {
            setError(true);
            return;
          }
          setData(result);
        })
        .catch((err) => {
          console.error('Talent Dynamics API Error:', err);
          setError(true);
        });
    }
  }, [data]);

  if (error) {
    return (
      <main className="status-screen">
        Talent Dynamics page ka data load nahi hua. WP API aur page slug check karein.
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

  const { banner, intro, gallery, highlight, blogs } = data;

  return (
    <main className="page-transition">
      {/* Talent Dynamics Hero Banner */}
      <section className="td-banner">
        {banner.image && (
          <img
            src={banner.image}
            alt={banner.title || data.page_title}
            className="td-banner-bg"
          />
        )}

        <div className="td-banner-overlay"></div>

        <div className="td-banner-content">
          <h1 className="td-banner-title">
            {banner.title || data.page_title}
          </h1>

          <nav className="td-banner-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{banner.breadcrumb_home || 'Home'}</Link>
            <span className="td-breadcrumb-sep">|</span>
            <span>{banner.breadcrumb_label || data.page_title}</span>
          </nav>
        </div>
      </section>

      {/* Talent Dynamics Intro Section */}
      <TalentDynamicsIntro intro={intro} />

      {/* Auto-Scrolling Staggered Image Carousel */}
      <AutoImageCarousel images={gallery} speed={30} />

      {/* Premium Superyacht Training Services Highlight Section */}
      <TalentDynamicsHighlight highlight={highlight} />

      {/* Reusable Blog Section */}
      <BlogSection blogs={blogs} />
      
      {/* Reusable FAQ Section */}
      <FaqSection faq={data.faq} />
    </main>
  );
}

export default TalentDynamicsPage;  