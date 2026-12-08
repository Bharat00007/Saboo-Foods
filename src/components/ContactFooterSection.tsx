import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { ENQUIRY_TYPES } from '@/data/siteData';
import './ContactFooterSection.css';

interface ContactFooterSectionProps {
  prefilledMessage?: string;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  prefilledMessage,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setInterest('Product Information');
      setSubmitted(false);
    }
  }, [prefilledMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="contact-title">
              Let’s bring
              <br />
              Saboo
              <br />
              to your shelves.
            </h2>
            <p className="contact-desc">
              For product information, retail availability, dealership, or
              distribution enquiries, send us a note. Our team will get back to
              you shortly.
            </p>
            <a href="mailto:info@saboofoods.com" className="contact-email">
              info@saboofoods.com
            </a>
          </div>

          <div className="contact-card">
            {submitted ? (
              <div className="contact-success" role="status">
                <CheckCircle2 size={36} className="contact-success-icon" />
                <h3 className="contact-success-title">Enquiry received</h3>
                <p className="contact-success-text">
                  Thank you, {name}. Our team will review your message and get
                  back to you at {email} shortly.
                </p>
                <button
                  type="button"
                  className="btn-coral"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setInterest('');
                    setMessage('');
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="enquiry-name" className="form-label">
                      YOUR NAME
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      className="form-input"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="enquiry-phone" className="form-label">
                      PHONE NUMBER
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      className="form-input"
                      placeholder="+91"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-email" className="form-label">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-type" className="form-label">
                    I&apos;M INTERESTED IN
                  </label>
                  <div className="select-wrap">
                    <select
                      id="enquiry-type"
                      className="form-input form-select"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                    >
                      <option value="">Select an enquiry type</option>
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} className="select-chevron" aria-hidden="true" />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-message" className="form-label">
                    MESSAGE
                  </label>
                  <textarea
                    id="enquiry-message"
                    className="form-input form-textarea"
                    placeholder="Tell us how we can help"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && <p className="form-error">{error}</p>}

                <div className="form-submit-row">
                  <button type="submit" className="btn-coral form-submit-btn">
                    <span>Send enquiry</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <footer className="site-footer">
          <p className="footer-copy">© 2026 Saboo Foods. All rights reserved.</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#products" className="footer-link">
              Products
            </a>
            <a href="#our-story" className="footer-link">
              Our story
            </a>
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
};
