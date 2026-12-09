import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { submitContactEnquiry } from '@/api/contactApi';
import { ENQUIRY_TYPES } from '@/data/siteData';
import './ContactFooterSection.css';

interface ContactFooterSectionProps {
  prefilledMessage?: string;
  onNavigateOurStory?: () => void;
}

const INDIAN_PHONE_REGEX = /^(?:\+91|91|0)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  prefilledMessage,
  onNavigateOurStory,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('');
  const [message, setMessage] = useState('');
  const [companyFax, setCompanyFax] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setEnquiryType('Product Information');
      setSubmitted(false);
      setError('');
    }
  }, [prefilledMessage]);

  const validateForm = (): string | null => {
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      return 'Please enter your full name.';
    }
    if (!INDIAN_PHONE_REGEX.test(cleanedPhone)) {
      return 'Please enter a valid 10-digit Indian mobile number (+91).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    if (!enquiryType) {
      return 'Please select an enquiry type.';
    }
    if (!trimmedMessage || trimmedMessage.length < 5) {
      return 'Please enter your message (at least 5 characters).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const { ok, data } = await submitContactEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        enquiryType,
        message: message.trim(),
        companyFax,
      });

      if (!ok) {
        const firstFieldError = data?.errors
          ? Object.values(data.errors)[0]
          : undefined;
        setError(
          firstFieldError ||
            data?.message ||
            'Unable to send your enquiry right now. Please try again.'
        );
        return;
      }

      setName('');
      setPhone('');
      setEmail('');
      setEnquiryType('');
      setMessage('');
      setCompanyFax('');
      setSubmitted(true);
    } catch {
      setError(
        'Network error while sending your enquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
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
                  Thank you for reaching out. Our team has received your enquiry
                  and will get back to you shortly.
                </p>
                <button
                  type="button"
                  className="btn-coral"
                  onClick={() => {
                    setSubmitted(false);
                    setError('');
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="company-fax">Company Fax</label>
                  <input
                    id="company-fax"
                    name="companyFax"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyFax}
                    onChange={(e) => setCompanyFax(e.target.value)}
                  />
                </div>

                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="enquiry-name" className="form-label">
                      YOUR NAME
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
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
                      name="phone"
                      type="tel"
                      className="form-input"
                      placeholder="+91"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-email" className="form-label">
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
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
                      name="enquiryType"
                      className="form-input form-select"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      required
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
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Tell us how we can help"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="btn-coral form-submit-btn"
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send enquiry'}</span>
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
            <a href="/#products" className="footer-link">
              Products
            </a>
            <a
              href="/our-story"
              className="footer-link"
              onClick={(e) => {
                if (onNavigateOurStory) {
                  e.preventDefault();
                  onNavigateOurStory();
                }
              }}
            >
              Our story
            </a>
            <a href="/#contact" className="footer-link">
              Contact
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
};
