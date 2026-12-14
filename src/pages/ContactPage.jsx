import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../ContactSection';
import MapSection from '../MapSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function ContactPage() {
  const [data, setData] = useState(() => getCachedData('/contact'));
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/contact')
        .then((result) => {
          if (!result || !result.banner) {
            setError(true);
            return;
          }
          setData(result);
        })
        .catch((err) => {
          console.error('Contact API Error:', err);
          setError(true);
        });
    }
  }, [data]);

  if (error) {
    return (
      <main className="status-screen">
        Contact page ka data load nahi hua. WP API aur page slug check karein.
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

  const { banner, contact_section, map } = data;

  return (
    <main className="page-transition">
      {/* Contact Hero Banner */}
      <section className="contact-banner">
        {banner.image && (
          <img
            src={banner.image}
            alt={banner.heading || data.page_title}
            className="contact-banner-bg"
          />
        )}

        <div className="contact-banner-overlay"></div>

        <div className="contact-banner-content">
          <h1 className="contact-banner-title">
            {banner.heading || data.page_title}
          </h1>

          <nav className="contact-banner-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{banner.breadcrumb_home || 'Home'}</Link>
            <span className="contact-breadcrumb-sep">|</span>
            <span>{banner.breadcrumb_label || 'Contact Us'}</span>
          </nav>
        </div>
      </section>

      {/* Dynamic Contact Info & Form Section */}
      <ContactSection contact={contact_section} />

      {/* Full-Width Dynamic Google Map Section */}
      <MapSection map={map} />
    </main>
  );
}

export default ContactPage;