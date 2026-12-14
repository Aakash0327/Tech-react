import { Link } from 'react-router-dom';

function CrewWelfareIntro({ intro }) {
  if (!intro || (!intro.heading && !intro.content && !intro.tagline)) {
    return null;
  }

  const headingLines = (intro.heading || '').split('\n').filter(Boolean);
  const btnLink = intro.button_link || '/contact';
  const isInternalRoute = btnLink.startsWith('/') && !btnLink.startsWith('//');

  return (
    <section className="cws-intro-section">
      <div className="cws-intro-container">
        {intro.sub_heading && (
          <span className="cws-intro-sub">{intro.sub_heading}</span>
        )}

        {headingLines.length > 0 && (
          <h2 className="cws-intro-heading">
            {headingLines.map((line, index) => (
              <span key={index} className="cws-intro-heading-line">
                {line}
              </span>
            ))}
          </h2>
        )}

        {intro.highlights && intro.highlights.length > 0 && (
          <div className="cws-intro-highlights">
            {intro.highlights.map((item, idx) => (
              <span key={idx} className="cws-intro-highlight-item">
                {item}
              </span>
            ))}
          </div>
        )}

        {intro.content && (
          <div
            className="cws-intro-text"
            dangerouslySetInnerHTML={{ __html: intro.content }}
          />
        )}

        {intro.tagline && (
          <p className="cws-intro-tagline">{intro.tagline}</p>
        )}

        {intro.button_text &&
          (isInternalRoute ? (
            <Link to={btnLink} className="cws-intro-btn">
              <span>{intro.button_text}</span>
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
          ) : (
            <a href={btnLink} className="cws-intro-btn">
              <span>{intro.button_text}</span>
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
          ))}
      </div>
    </section>
  );
}

export default CrewWelfareIntro;