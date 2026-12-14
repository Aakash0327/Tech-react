import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { getCachedData, fetchCachedData } from '../apiCache';

function BlogDetailPage() {
  const { slug } = useParams();
  const location = useLocation();
  const endpoint = `/blog/${slug}`;

  const [post, setPost] = useState(
    () => getCachedData(endpoint) || location.state?.post || null
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setError(false);

    const cached = getCachedData(endpoint);
    if (cached) {
      setPost(cached);
      return;
    }

    if (location.state?.post) {
      setPost(location.state.post);
    } else {
      setPost(null);
    }

    fetchCachedData(endpoint)
      .then((result) => {
        if (!result || !result.title) {
          if (!location.state?.post) setError(true);
          return;
        }
        setPost(result);
      })
      .catch((err) => {
        console.error('Single Blog API Error:', err);
        if (!location.state?.post) setError(true);
      });
  }, [slug, endpoint, location.state]);

  if (error) {
    return (
      <main className="status-screen">
        <p>Blog post nahi mila.</p>
        <Link to="/blog" className="blog-back-btn" style={{ marginTop: '16px' }}>
          ← Back to All Blogs
        </Link>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="page-skeleton">
        <div className="skeleton-inner-banner"></div>
      </main>
    );
  }

  const relatedPosts = post.related_posts || [];

  return (
    <main className="page-transition">
      {/* Top Hero Banner with Breadcrumb */}
      <section className="blog-detail-banner">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="blog-detail-banner-bg"
          />
        )}
        <div className="blog-detail-banner-overlay"></div>

        <div className="blog-detail-banner-content">
          {post.categories && post.categories.length > 0 && (
            <span className="blog-detail-category">{post.categories[0]}</span>
          )}

          <h1 className="blog-detail-title">{post.title}</h1>

          <nav className="blog-detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="blog-breadcrumb-sep">|</span>
            <Link to="/blog">Blog</Link>
            <span className="blog-breadcrumb-sep">|</span>
            <span>{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Main Article Body */}
      <article className="blog-detail-section">
        <div className="blog-detail-container">
          <div className="blog-detail-meta">
            <span>{post.date}</span>
            <span className="blog-detail-dot">•</span>
            <span>{post.read_time}</span>
            {post.author && (
              <>
                <span className="blog-detail-dot">•</span>
                <span>By {post.author}</span>
              </>
            )}
          </div>

          {post.image && (
            <div className="blog-detail-featured">
              <img src={post.image} alt={post.title} />
            </div>
          )}

          <div
            className="blog-detail-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="blog-detail-footer">
            <Link to="/blog" className="blog-back-btn">
              ← Back to All Blogs
            </Link>
          </div>
        </div>
      </article>

      {/* Related / Recent Posts */}
      {relatedPosts.length > 0 && (
        <section className="blog-related-section">
          <div className="blog-container">
            <h2 className="blog-section-heading">
              <span className="blog-pink-word">More</span> Articles
            </h2>

            <div className="blog-related-grid">
              {relatedPosts.map((rel) => {
                const relUrl = `/blog/${rel.slug || rel.id}`;
                return (
                  <article key={rel.id} className="blog-card">
                    <Link to={relUrl} className="blog-img-wrap blog-card-link">
                      {rel.image ? (
                        <img
                          src={rel.image}
                          alt={rel.title}
                          className="blog-img"
                          loading="lazy"
                        />
                      ) : (
                        <div className="blog-img-placeholder" />
                      )}
                    </Link>

                    <div className="blog-meta">
                      <span>{rel.date}</span>
                      <span>{rel.read_time}</span>
                    </div>

                    <h3 className="blog-title">
                      <Link to={relUrl} className="blog-title-link">
                        {rel.title}
                      </Link>
                    </h3>

                    <p className="blog-excerpt">{rel.excerpt}</p>

                    <Link to={relUrl} className="blog-read-more">
                      <span>Read More</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="4" y1="12" x2="20" y2="12"></line>
                        <polyline points="14 6 20 12 14 18"></polyline>
                      </svg>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default BlogDetailPage;