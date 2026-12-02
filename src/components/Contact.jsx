import { useState } from 'react';
import { Mail, MapPin, Github, Linkedin, Send, Info, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact section featuring direct contact info, social links,
 * client-side validated form UI, and transparent backend-integration notice.
 */
function Contact({ onPlaceholderLink }) {
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitNotice, setSubmitNotice] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
    if (submitNotice) setSubmitNotice('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMessage('Please fill in all fields before submitting.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Honest UI feedback — no fake backend transmission
    setErrorMessage('');
    setSubmitNotice(
      'Form validation passed. Backend integration (such as a Node.js/Express endpoint, Formspree, or EmailJS) is required to actually send messages.'
    );
  };

  const handleSocialClick = (event, linkObj, label) => {
    if (linkObj.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(
        `${label} is currently a placeholder. Update PERSONAL_INFO in src/data/portfolioData.js.`
      );
    }
  };

  const isEmailPlaceholder = PERSONAL_INFO.email.startsWith('[');

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to internship opportunities, collaborative projects, and connecting with fellow developers."
        />

        <div className="contact__grid">
          <div
            ref={leftRef}
            className={`contact__info reveal ${leftVisible ? 'reveal--visible' : ''}`}
          >
            <div className="contact-card">
              <h3 className="contact-card__title">Contact Information</h3>
              <p className="contact-card__text">
                Feel free to reach out via email or connect through GitHub and LinkedIn.
              </p>

              <ul className="contact-card__list">
                <li className="contact-card__item">
                  <span className="contact-card__icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">Email</span>
                    {isEmailPlaceholder ? (
                      <span className="contact-card__value">{PERSONAL_INFO.email}</span>
                    ) : (
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-card__link">
                        {PERSONAL_INFO.email}
                      </a>
                    )}
                  </div>
                </li>

                <li className="contact-card__item">
                  <span className="contact-card__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">Location</span>
                    <span className="contact-card__value">{PERSONAL_INFO.location}</span>
                  </div>
                </li>
              </ul>

              <div className="contact-card__socials">
                <span className="contact-card__socials-title">Social Profiles</span>
                <div className="contact-card__social-row">
                  <a
                    href={PERSONAL_INFO.github.url}
                    target={PERSONAL_INFO.github.isPlaceholder ? undefined : '_blank'}
                    rel={PERSONAL_INFO.github.isPlaceholder ? undefined : 'noopener noreferrer'}
                    onClick={(e) => handleSocialClick(e, PERSONAL_INFO.github, 'GitHub Profile')}
                    className="contact-social-pill"
                  >
                    <Github size={17} aria-hidden="true" />
                    <span>{PERSONAL_INFO.github.label}</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin.url}
                    target={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : '_blank'}
                    rel={PERSONAL_INFO.linkedin.isPlaceholder ? undefined : 'noopener noreferrer'}
                    onClick={(e) =>
                      handleSocialClick(e, PERSONAL_INFO.linkedin, 'LinkedIn Profile')
                    }
                    className="contact-social-pill"
                  >
                    <Linkedin size={17} aria-hidden="true" />
                    <span>{PERSONAL_INFO.linkedin.label}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={rightRef}
            className={`contact__form-wrap reveal reveal-delay-1 ${
              rightVisible ? 'reveal--visible' : ''
            }`}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__notice" role="note">
                <Info size={18} className="contact-form__notice-icon" aria-hidden="true" />
                <p>
                  <strong>Frontend Form Preview:</strong> This form requires backend or
                  third-party service integration (e.g., Formspree, EmailJS, or a Node.js API) to
                  deliver messages.
                </p>
              </div>

              <div className="contact-form__row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-field__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-field__input"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-field__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-field__input"
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-field__label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship opportunity, project inquiry, etc."
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-field__input"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-field__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className="form-field__input form-field__textarea"
                  required
                />
              </div>

              {errorMessage && (
                <div className="contact-form__feedback contact-form__feedback--error" role="alert">
                  <AlertCircle size={17} aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {submitNotice && (
                <div className="contact-form__feedback contact-form__feedback--info" role="status">
                  <Info size={17} aria-hidden="true" />
                  <span>{submitNotice}</span>
                </div>
              )}

              <button type="submit" className="btn btn--primary contact-form__submit">
                Send Message
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
