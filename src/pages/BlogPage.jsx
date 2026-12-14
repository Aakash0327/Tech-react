import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BlogSection from '../BlogSection';
import { getCachedData, fetchCachedData } from '../apiCache';

function BlogPage() {
  const [data, setData] = useState(() => getCachedData('/blog'));
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!data) {
      fetchCachedData('/blog')
        .then((result) => {
          if (!result || !result.banner) {
            setError(true);
            return;
          }
          setData(result);
        })
        .catch((err) => {
          console.error('Blog Page API Error:', err);
          setError(true);
        });
    }
  }, [data]);

  if (error) {
    return (
      <main className="status-screen">
        Blog page ka data load nahi hua. WP API aur page slug check karein.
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

  const { banner, blogs } = data;

  return (
    <main className="page-transition">
      {/* Blog Hero Banner Section */}
      <section className="blog-banner">
        {banner.image && (
          <img
            src={banner.image}
            alt={banner.heading || 'Blog'}
            className="blog-banner-bg"
          />
        )}

        <div className="blog-banner-overlay"></div>

        <div className="blog-banner-content">
          <h1 className="blog-banner-title">
            {banner.heading || 'Blog'}
          </h1>

          <nav className="blog-banner-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{banner.breadcrumb_home || 'Home'}</Link>
            <span className="blog-breadcrumb-sep">|</span>
            <span>{banner.breadcrumb_label || 'Blog'}</span>
          </nav>
        </div>
      </section>

      {/* Reusable Blog Section */}
      <BlogSection blogs={blogs} />
    </main>
  );
}

export default BlogPage;