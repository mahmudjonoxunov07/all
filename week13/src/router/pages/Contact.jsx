import { useState } from 'react';
import { profile } from '../data/portfolio.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Project', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name';
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = 'Enter a valid email';
    if (form.message.trim().length < 10) nextErrors.message = 'Write at least 10 characters';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    // The lecture's requirement: log the submitted object to the console.
    console.log('Contact form submitted:', form);

    setSent(true);
    setForm({ name: '', email: '', subject: 'Project', message: '' });
    setErrors({});
  }

  return (
    <section className="section contact-page" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h1 id="contact-title">Send a message</h1>
          <p className="section-note">
            This form is fully controlled: React owns every value, validates on submit, and
            logs the resulting object. Press submit and open the console.
          </p>

          <dl className="contact-details">
            <div><dt>Email</dt><dd>mahmudjonoxunov07@gmail.com</dd></div>
            <div><dt>Location</dt><dd>{profile.location}</dd></div>
            <div><dt>Student ID</dt><dd>{profile.studentId}</dd></div>
          </dl>
        </div>

        {sent ? (
          <div className="contact-sent" role="status">
            <span aria-hidden="true">✓</span>
            <h2>Message logged</h2>
            <p>The object was written to the browser console and the fields were reset.</p>
            <button type="button" className="button button-solid" onClick={() => setSent(false)}>
              Write another
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              <span>Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small className="field-error">{errors.name}</small>}
            </label>

            <label>
              <span>Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <small className="field-error">{errors.email}</small>}
            </label>

            <label>
              <span>Subject</span>
              <select name="subject" value={form.subject} onChange={handleChange}>
                <option>Project</option>
                <option>Internship</option>
                <option>Coursework</option>
                <option>Something else</option>
              </select>
            </label>

            <label>
              <span>Message</span>
              <textarea
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <small className="field-error">{errors.message}</small>}
              <small className="char-count">{form.message.length} characters</small>
            </label>

            <button type="submit" className="button button-solid">
              Send message <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;
