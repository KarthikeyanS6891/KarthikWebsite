import { useState } from 'react';
import styles from './Contact.module.css';

const INITIAL = { fullName: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setStatus({ state: 'sending', msg: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({
          state: 'error',
          msg: data.error || 'Please fix the highlighted fields and try again.',
        });
        return;
      }

      setForm(INITIAL);
      setStatus({ state: 'success', msg: 'Thanks! Your message was sent. I will get back to you soon.' });
    } catch (err) {
      setStatus({ state: 'error', msg: 'Network error. Please try again.' });
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <p className="section-kicker">Contact</p>
        <h2 className="section-title">Let&apos;s talk.</h2>
        <p className="section-lead">
          Have a role, collaboration, or project in mind? Drop your details below and I will
          reply from my inbox.
        </p>

        <div className={styles.layout}>
          <aside className={styles.side}>
            <h3>Prefer direct contact?</h3>
            <p className={styles.sideText}>
              You can also reach me via email. I usually respond within 1&ndash;2 business days.
            </p>
            <ul className={styles.meta}>
              <li>
                <span>Email</span>
                <a href="mailto:karthikeyan6891@gmail.com">karthikeyan6891@gmail.com</a>
              </li>
              <li>
                <span>Location</span>
                <span>India</span>
              </li>
              <li>
                <span>Response</span>
                <span>Within 1&ndash;2 business days</span>
              </li>
            </ul>
          </aside>

          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.row}>
              <Field
                label="Full name *"
                id="fullName"
                value={form.fullName}
                onChange={update('fullName')}
                error={errors.fullName}
                autoComplete="name"
                required
              />
              <Field
                label="Email *"
                id="email"
                type="email"
                value={form.email}
                onChange={update('email')}
                error={errors.email}
                autoComplete="email"
                required
              />
            </div>
            <div className={styles.row}>
              <Field
                label="Phone"
                id="phone"
                type="tel"
                value={form.phone}
                onChange={update('phone')}
                error={errors.phone}
                autoComplete="tel"
              />
              <Field
                label="Subject"
                id="subject"
                value={form.subject}
                onChange={update('subject')}
                error={errors.subject}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={update('message')}
                aria-invalid={!!errors.message}
                required
              />
              {errors.message && <span className={styles.errorText}>{errors.message}</span>}
            </div>

            <div className={styles.actions}>
              <button
                className={styles.submit}
                type="submit"
                disabled={status.state === 'sending'}
              >
                {status.state === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status.msg && (
                <p
                  className={`${styles.status} ${
                    status.state === 'success' ? styles.ok : styles.err
                  }`}
                  role="status"
                >
                  {status.msg}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, error, type = 'text', ...rest }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} aria-invalid={!!error} {...rest} />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
