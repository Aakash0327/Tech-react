import { Link } from 'react-router-dom';

function TalentDynamicsIntro({ intro }) {
  if (!intro || (!intro.heading && !intro.content && !intro.image)) {
    return null;
  }

  const btnLink = intro.button_link || '#contact';
  const isInternalRoute = btnLink.startsWith('/') && !btnLink.startsWith('//');

  return (
    <section className="td-intro-section">
      <div className="td-intro-container">
        {/* Left Column: Diagram Image */}
        <div className="td-intro-media">
          {intro.image && (
            <img
              src={intro.image}
              alt={intro.heading || 'Talent Dynamics'}
              className="td-intro-img"
            />
          )}
        </div>

        {/* Right Column: Text Content & Pink Pill Button */}
        <div className="td-intro-content">
          {intro.sub_heading && (
            <span className="td-intro-sub">{intro.sub_heading}</span>
          )}

          {intro.heading && (
            <h2 className="td-intro-heading">{intro.heading}</h2>
          )}

          {intro.content && (
            <div
              className="td-intro-text"
              dangerouslySetInnerHTML={{ __html: intro.content }}
            />
          )}

          {intro.button_text &&
            (isInternalRoute ? (
              <Link to={btnLink} className="td-intro-btn">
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
              <a href={btnLink} className="td-intro-btn">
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
      </div>
    </section>
  );
}

export default TalentDynamicsIntro;