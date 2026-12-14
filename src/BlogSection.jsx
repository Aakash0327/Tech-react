import { Link } from 'react-router-dom';

function BlogSection({ blogs }) {
  const posts = blogs?.posts || [];
  if (!blogs || posts.length === 0) return null;

  const rawHeading = (blogs.heading || 'Latest News & Updates').trim();
  const headingWords = rawHeading.split(/\s+/);
  const firstWord = headingWords[0] || '';
  const remainingHeading = headingWords.slice(1).join(' ');

  return (
    <section id="blogs" className="blog-section">
      <div className="blog-container">
        <h2 className="blog-section-heading">
          <span className="blog-pink-word">{firstWord}</span> {remainingHeading}
        </h2>

        <div className="blog-grid">
          {posts.map((post) => {
            const detailUrl = `/blog/${post.slug || post.id}`;

            return (
              <article key={post.id} className="blog-card">
                <Link
                  to={detailUrl}
                  state={{ post }}
                  className="blog-img-wrap blog-card-link"
                >
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="blog-img"
                      loading="lazy"
                    />
                  ) : (
                    <div className="blog-img-placeholder" />
                  )}
                </Link>

                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span>{post.read_time}</span>
                </div>

                <h3 className="blog-title">
                  <Link
                    to={detailUrl}
                    state={{ post }}
                    className="blog-title-link"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="blog-excerpt">{post.excerpt}</p>

                <Link
                  to={detailUrl}
                  state={{ post }}
                  className="blog-read-more"
                >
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
  );
}

export default BlogSection;