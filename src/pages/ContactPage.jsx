import { useState, useEffect } from 'react';
import { useSiteData } from '../context/useSiteData';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import './ContactPage.css';

export default function ContactPage() {
  const { siteData } = useSiteData();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    document.title = 'Contact — Gyan CineArt';
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare structured email subject & body
    const emailSubject = encodeURIComponent(`[Website Inquiry] ${formData.subject}`);
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Subject: ${formData.subject}\n\n` +
      `Message:\n${formData.message}\n`
    );

    // Open user's email client addressed directly to the brand email
    window.location.href = `mailto:${siteData.contact.email}?subject=${emailSubject}&body=${emailBody}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <main className="contact-page">
      <div className="container contact-page__container">
        <div className="contact-page__grid">
          
          {/* Left Column: Direct Details & Information */}
          <div className="contact-page__info">
            <h1 className="cinema-heading contact-page__headline">
              LET'S CREATE<br />
              SOMETHING AMAZING<span className="accent-dot">.</span>
            </h1>

            <p className="contact-page__sub">
              Have a project in mind? We'd love to hear about it. Let's create powerful stories together.
            </p>

            {/* Contact details with circular gold outline icons */}
            <div className="contact-page__methods">
              {/* Location */}
              <div className="contact-method">
                <div className="contact-method__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="contact-method__text">
                  <span className="contact-method__label">LOCATION</span>
                  <span className="contact-method__value">{siteData.contact.location}</span>
                  <span className="contact-method__desc">{siteData.contact.locationDetail}</span>
                </div>
              </div>

              {/* Phone */}
              <div className="contact-method">
                <div className="contact-method__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="contact-method__text">
                  <span className="contact-method__label">PHONE</span>
                  <a href={`tel:${siteData.contact.phone.replace(/\s+/g, '')}`} className="contact-method__value contact-method__link">
                    {siteData.contact.phone}
                  </a>
                  <span className="contact-method__desc">{siteData.contact.phoneHours}</span>
                </div>
              </div>

              {/* Email */}
              <div className="contact-method">
                <div className="contact-method__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-method__text">
                  <span className="contact-method__label">EMAIL</span>
                  <a href={`mailto:${siteData.contact.email}`} className="contact-method__value contact-method__link">
                    {siteData.contact.email}
                  </a>
                  <span className="contact-method__desc">{siteData.contact.emailResponse}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphic Dark Amber Message Form */}
          <Card className="contact-page__card">
            <div className="contact-card__header">
              <div className="contact-card__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <div className="contact-card__titles">
                <h2 className="contact-card__title">SEND US A MESSAGE</h2>
                <p className="contact-card__subtitle">Fill out the form below and we'll get back to you soon.</p>
              </div>
            </div>

            {submitted ? (
              <div className="contact-form__success">
                <div className="success-icon">✓</div>
                <h3>Message Received!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Your Message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="form-input form-textarea"
                  ></textarea>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <span>SEND MESSAGE</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </Button>
              </form>
            )}
          </Card>

        </div>
      </div>
    </main>
  );
}
