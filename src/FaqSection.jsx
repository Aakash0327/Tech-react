import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCachedData, fetchCachedData } from './apiCache';

function FaqSection({ faq: propFaq }) {
  const [faqData, setFaqData] = useState(
    () => propFaq || getCachedData('/faq')
  );
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    if (propFaq) {
      setFaqData(propFaq);
      return;
    }

    if (!faqData) {
      fetchCachedData('/faq')
        .then((result) => setFaqData(result))
        .catch((err) => console.error('FAQ API Error:', err));
    }
  }, [propFaq, faqData]);

  const items = faqData?.items || [];
  if (!faqData || items.length === 0) return null;

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const btnLink = faqData.button_link || '#contact';
  const isInternalRoute = btnLink.startsWith('/') && !btnLink.startsWith('//');

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        {/* Left Column */}
        <div className="faq-left">
          {faqData.sub_heading && (
            <span className="faq-sub-heading">{faqData.sub_heading}</span>
          )}

          {faqData.heading && (
            <h2 className="faq-heading">{faqData.heading}</h2>
          )}

          {faqData.description && (
            <p className="faq-desc">{faqData.description}</p>
          )}

          {faqData.button_text &&
            (isInternalRoute ? (
              <Link to={btnLink} className="faq-pill-btn">
                <span>{faqData.button_text}</span>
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
              <a href={btnLink} className="faq-pill-btn">
                <span>{faqData.button_text}</span>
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

        {/* Right Column: Accordion List */}
        <div className="faq-list">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`faq-item ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-q-left">
                    <span className="faq-q-text">{item.question}</span>
                  </span>

                  <span className="faq-plus-icon" aria-hidden="true">
                    <span className="faq-bar-h"></span>
                    <span className="faq-bar-v"></span>
                  </span>
                </button>

                <div className="faq-answer-wrap">
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;