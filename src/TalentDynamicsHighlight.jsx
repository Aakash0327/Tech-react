function TalentDynamicsHighlight({ highlight }) {
  if (!highlight || (!highlight.heading && !highlight.content && !highlight.image)) {
    return null;
  }

  return (
    <section className="td-highlight-section">
      <div className="td-highlight-container">
        {/* Centered Heading & Paragraphs */}
        <div className="td-highlight-header">
          {highlight.heading && (
            <h2 className="td-highlight-heading">{highlight.heading}</h2>
          )}

          {highlight.content && (
            <div
              className="td-highlight-text"
              dangerouslySetInnerHTML={{ __html: highlight.content }}
            />
          )}
        </div>

        {/* Wide Rounded Image */}
        {highlight.image && (
          <div className="td-highlight-media">
            <img
              src={highlight.image}
              alt={highlight.heading || 'Premium Superyacht Training Services'}
              className="td-highlight-img"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default TalentDynamicsHighlight;