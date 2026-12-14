import { useState } from 'react';

const API_BASE = `${import.meta.env.VITE_API_URL}/myapi/v1`;

function generateMathProblem() {
  const num1 = Math.floor(Math.random() * 10) + 8; // 8 se 17
  const num2 = Math.floor(Math.random() * 7) + 1;  // 1 se 7
  return {
    question: `${num1} - ${num2} = ?`,
    answer: num1 - num2,
  };
}

function ContactIcon({ type }) {
  if (type === 'whatsapp') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
      </svg>
    );
  }

  if (type === 'email') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  );
}

function ContactSection({ contact }) {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    message: '',
    captcha: '',
  });

  const [mathProblem, setMathProblem] = useState(() => generateMathProblem());
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  if (!contact) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', text: '' });

    // Math Captcha Verify karein
    if (parseInt(form.captcha, 10) !== mathProblem.answer) {
      setFeedback({
        type: 'error',
        text: 'Incorrect calculation answer. Please try again.',
      });
      setMathProblem(generateMathProblem());
      setForm((prev) => ({ ...prev, captcha: '' }));
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/contact-submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Something went wrong.');
      }

      setFeedback({
        type: 'success',
        text: result.message || contact.success_message,
      });

      setForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        message: '',
        captcha: '',
      });
      setMathProblem(generateMathProblem());
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-main-section" id="contact">
      <div className="contact-main-container">
        {/* Left Column: Heading + Contact Info Items */}
        <div className="contact-info-col">
          {contact.left_heading && (
            <h2 className="contact-left-heading">{contact.left_heading}</h2>
          )}

          <div className="contact-info-list">
            {(contact.info_items || []).map((item, idx) => (
              <div key={idx} className="contact-info-item">
                <div className="contact-info-icon">
                  <ContactIcon type={item.type} />
                </div>

                <div className="contact-info-details">
                  <span className="contact-info-label">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.type === 'whatsapp' ? '_blank' : undefined}
                      rel={item.type === 'whatsapp' ? 'noreferrer' : undefined}
                      className="contact-info-value"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact-info-value">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Dynamic Form */}
        <div className="contact-form-col">
          {contact.sub_heading && (
            <span className="contact-form-sub">{contact.sub_heading}</span>
          )}

          {contact.heading && (
            <h2 className="contact-form-heading">{contact.heading}</h2>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Row 1: First Name & Last Name */}
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="cf_first_name">
                  {contact.first_name_label || 'First Name'}
                  <span className="req-star">*</span>
                </label>
                <input
                  id="cf_first_name"
                  type="text"
                  name="first_name"
                  value={form.first_name}
                  onChange={handleChange}
                  placeholder={contact.first_name_ph || 'Enter Your First Name'}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="cf_last_name">
                  {contact.last_name_label || 'Last Name'}
                  <span className="req-star">*</span>
                </label>
                <input
                  id="cf_last_name"
                  type="text"
                  name="last_name"
                  value={form.last_name}
                  onChange={handleChange}
                  placeholder={contact.last_name_ph || 'Enter Your Last Name'}
                  required
                />
              </div>
            </div>

            {/* Row 2: Email & Phone */}
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="cf_email">
                  {contact.email_label || 'Email Address'}
                  <span className="req-star">*</span>
                </label>
                <input
                  id="cf_email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={contact.email_ph || 'Enter Your Email Address'}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="cf_phone">
                  {contact.phone_label || 'Phone Number'}
                  <span className="req-star">*</span>
                </label>
                <input
                  id="cf_phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder={contact.phone_ph || 'Enter Your Phone No.'}
                  required
                />
              </div>
            </div>

            {/* Row 3: Message Textarea */}
            <div className="contact-field">
              <label htmlFor="cf_message">
                {contact.message_label || 'Message'}
                <span className="req-star">*</span>
              </label>
              <textarea
                id="cf_message"
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                placeholder={
                  contact.message_ph || 'Write something in your mind...'
                }
                required
              ></textarea>
            </div>

            {/* Row 4: Math Calculation Captcha */}
            <div className="contact-field">
              <label htmlFor="cf_captcha">
                {contact.captcha_label || 'Solve the calculation:'}
                <span className="req-star">*</span>
              </label>
              <span className="contact-math-question">
                {mathProblem.question}
              </span>
              <input
                id="cf_captcha"
                type="number"
                name="captcha"
                value={form.captcha}
                onChange={handleChange}
                required
              />
            </div>

            {/* Status Message */}
            {feedback.text && (
              <div
                className={`contact-feedback ${
                  feedback.type === 'success' ? 'is-success' : 'is-error'
                }`}
              >
                {feedback.text}
              </div>
            )}

            {/* Pink Pill Submit Button */}
            <div className="contact-submit-wrap">
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={submitting}
              >
                {submitting ? 'Sending...' : contact.button_text || 'Submit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
