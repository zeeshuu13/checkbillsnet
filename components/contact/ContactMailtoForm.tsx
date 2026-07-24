"use client";

import { useState, type FormEvent } from "react";

const INFO_EMAIL = "info@checkbills.net";

export function ContactMailtoForm() {
  const [hint, setHint] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const subject = `CheckBills.net — ${name || "Website inquiry"}`;
    const body = [
      name ? `Name: ${name}` : null,
      email ? `Reply email: ${email}` : null,
      "",
      message || "(Please add your question above.)",
    ]
      .filter(Boolean)
      .join("\n");
    setHint("If your email app did not open, copy our address from the card above.");
    window.location.href = `mailto:${INFO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="contact-form-wrap">
      <h2 className="contact-form-wrap__title" id="contact-form-heading">
        Send a message
      </h2>
      <p className="contact-form-wrap__lead">
        Your device will open your default email app with this message addressed to{" "}
        <strong>{INFO_EMAIL}</strong>. You can edit the email before sending.
      </p>
      <form className="contact-form" onSubmit={onSubmit} aria-labelledby="contact-form-heading">
        <div className="contact-form__row">
          <label className="contact-form__label" htmlFor="contact-name">
            Your name
          </label>
          <input
            id="contact-name"
            className="contact-form__input"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Full name"
          />
        </div>
        <div className="contact-form__row">
          <label className="contact-form__label" htmlFor="contact-email">
            Your email <span className="contact-form__req">(required)</span>
          </label>
          <input
            id="contact-email"
            className="contact-form__input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="contact-form__row">
          <label className="contact-form__label" htmlFor="contact-message">
            Message <span className="contact-form__req">(required)</span>
          </label>
          <textarea
            id="contact-message"
            className="contact-form__textarea"
            name="message"
            placeholder="Tell us how we can help (feedback, partnership ideas, or a question about the site)."
            required
          />
        </div>
        <button type="submit" className="contact-form__submit">
          Open email app
        </button>
      </form>
      {hint ? (
        <p className="contact-form__hint-bottom" role="status">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
