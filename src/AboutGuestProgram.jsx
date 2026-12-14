import { Link } from 'react-router-dom';

function AboutGuestProgram({ program }) {
  if (
    !program ||
    (!program.left_image &&
      !program.heading &&
      !program.content &&
      !program.right_image)
  ) {
    return null;
  }

  const btnLink = program.button_link || '/training';
  const isInternalRoute = btnLink.startsWith('/') && !btnLink.startsWith('//');

  const arrowIcon = (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <polyline points="14 6 20 12 14 18"></polyline>
    </svg>
  );

  return (
    <section className="about-guest-section">
      {/* Left Image */}
      <div className="about-guest-media">
        {program.left_image && (
          <img
            src={program.left_image}
            alt={program.heading || 'Phoenix GUEST Program'}
            className="about-guest-img"
            loading="lazy"
          />
        )}
      </div>

      {/* Center Content Box */}
      <div className="about-guest-center">
        <div className="about-guest-body">
          {program.sub_heading && (
            <span className="about-guest-sub">{program.sub_heading}</span>
          )}

          {program.heading && (
            <h2 className="about-guest-heading">{program.heading}</h2>
          )}

          {program.content && (
            <div
              className="about-guest-text"
              dangerouslySetInnerHTML={{ __html: program.content }}
            />
          )}
        </div>

        {program.button_text &&
          (isInternalRoute ? (
            <Link to={btnLink} className="about-guest-link">
              <span>{program.button_text}</span>
              {arrowIcon}
            </Link>
          ) : (
            <a href={btnLink} className="about-guest-link">
              <span>{program.button_text}</span>
              {arrowIcon}
            </a>
          ))}
      </div>

      {/* Right Image */}
      <div className="about-guest-media">
        {program.right_image && (
          <img
            src={program.right_image}
            alt={program.heading || 'Hospitality Training'}
            className="about-guest-img"
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
}

export default AboutGuestProgram;