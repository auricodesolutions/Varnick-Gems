import React, { useState } from "react";
import "./Contact.css";

export default function Contact({ theme = "light" }) {
  const [status, setStatus] = useState({ sent: false, errors: {} });
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Please enter a valid email.";
    if (form.phone && !/^[\d+\-\s()]{6,}$/.test(form.phone))
      errs.phone = "Please enter a valid phone (digits only).";
    if (form.message.trim().length < 10)
      errs.message = "Tell us a little more (10+ characters).";
    return errs;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setStatus({ sent: false, errors: errs });
      return;
    }
    setLoading(true);
    // Simulate sending…
    setTimeout(() => {
      setLoading(false);
      setStatus({ sent: true, errors: {} });
      // reset form
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 900);
  };

  return (
    <main className={`contact theme-${theme}`}>
      {/* Hero */}
      <header className="contact__hero">
        <div className="contact__hero-inner">
          <p className="eyebrow">Contact Us</p>
          <h1>Visit our showroom or send us a message</h1>
          <p className="lead">
            We welcome tourists and collectors. Honest guidance, fair prices,
            and worldwide shipping.
          </p>
        </div>
      </header>

      {/* Shell */}
      <div className="contact__wrap">
        {/* Info / Map */}
        <aside className="contact__info">
          <div className="card">
            <h3>Showroom</h3>
            <p>
              123 Gem Street, Ratnapura, Sri Lanka<br />
              <a
                className="link"
                href="https://maps.google.com/?q=Varnick+Gems+Ratnapura"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </p>

            <div className="grid2">
              <div>
                <h4>Hours</h4>
                <ul className="list">
                  <li>Mon–Fri: 9:30am–6:30pm</li>
                  <li>Sat: 10:00am–5:00pm</li>
                  <li>Sun: By appointment</li>
                </ul>
              </div>
              <div>
                <h4>Contact</h4>
                <ul className="list">
                  <li>Phone: <a className="link" href="tel:+94700000000">+94 70 000 0000</a></li>
                  <li>WhatsApp: <a className="link" href="https://wa.me/94700000000">Chat on WhatsApp</a></li>
                  <li>Email: <a className="link" href="mailto:hello@varnickgems.com">hello@varnickgems.com</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="map card">
            {/* Replace the query with your exact address or place name */}
            <iframe
              title="Varnick Gems Location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Varnick+Gems+Ratnapura+Sri+Lanka&output=embed"
            />
          </div>
        </aside>

        {/* Form */}
        <section className="contact__form card">
          <h3>Send a message</h3>

          {status.sent ? (
            <div className="alert alert--success" role="status" aria-live="polite">
              <strong>Thank you!</strong> We’ve received your message and will reply soon.
            </div>
          ) : null}

          <form onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={onChange}
                aria-invalid={Boolean(status.errors.name)}
              />
              {status.errors.name && <p className="error">{status.errors.name}</p>}
            </div>

            <div className="field two">
              <div>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  aria-invalid={Boolean(status.errors.email)}
                />
                {status.errors.email && <p className="error">{status.errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone">Phone (optional)</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  aria-invalid={Boolean(status.errors.phone)}
                />
                {status.errors.phone && <p className="error">{status.errors.phone}</p>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={form.message}
                onChange={onChange}
                aria-invalid={Boolean(status.errors.message)}
              />
              {status.errors.message && <p className="error">{status.errors.message}</p>}
            </div>

            <div className="actions">
              <button className="btn btn--primary" disabled={loading}>
                {loading ? "Sending…" : "Send message"}
              </button>
              <a className="btn btn--ghost" href="https://wa.me/94700000000" target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
            </div>
          </form>

          <p className="note">
            Prefer email? Write to{" "}
            <a className="link" href="mailto:hello@varnickgems.com">hello@varnickgems.com</a>
          </p>
        </section>
      </div>
    </main>
  );
}
