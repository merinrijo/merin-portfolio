import { useState } from 'react';
import axios from 'axios';
import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import personalInfo from '../data/personalInfo.js';
import { MailIcon, PhoneIcon, MapPinIcon } from './Icons.jsx';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initialForm = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errors = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.subject.trim() || form.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

function Contact() {
  const revealRef = useReveal();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ state: 'idle', message: '' });
      return;
    }

    setStatus({ state: 'loading', message: '' });

    try {
      const response = await axios.post(`${API_URL}/api/contact`, form);
      setStatus({
        state: 'success',
        message: response.data.message || "Thanks for reaching out! I'll get back to you soon.",
      });
      setForm(initialForm);
    } catch (error) {
      const message =
        error.response?.data?.message || 'Something went wrong. Please try again in a moment.';
      setStatus({ state: 'error', message });
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading
          number="06"
          title="Contact"
          subtitle="Have an opportunity or a question? I'd love to hear from you."
        />

        <div className="contact-grid reveal" ref={revealRef}>
          <div className="contact-info">
            <p>
              Feel free to reach out for job opportunities, collaborations, or just to say hi.
              I typically respond within a couple of days.
            </p>

            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MailIcon width="16" height="16" />
              </span>
              <a href={personalInfo.socials.email}>{personalInfo.email}</a>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <PhoneIcon />
              </span>
              <span>{personalInfo.phone}</span>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon">
                <MapPinIcon />
              </span>
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p className="form-error" id="name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p className="form-error" id="email-error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <p className="form-error" id="subject-error">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me a bit about the opportunity or your question..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p className="form-error" id="message-error">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending...' : 'Send Message'}
            </button>

            {status.state === 'success' && (
              <p className="form-status success" role="status">
                {status.message}
              </p>
            )}
            {status.state === 'error' && (
              <p className="form-status error" role="alert">
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
