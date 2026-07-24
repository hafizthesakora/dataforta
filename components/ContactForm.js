"use client";

import { useState } from "react";
import { solutions } from "@/lib/data";
import Icon from "./Icon";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // No backend wired yet — acknowledge locally.
    // Hook this up to an email service or API route when ready.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="df-panel df-panel--accent" style={{ textAlign: "center" }}>
        <span
          className="df-card__icon"
          style={{ margin: "0 auto 1rem", width: 56, height: 56 }}
        >
          <Icon name="check" size={28} />
        </span>
        <h3 style={{ marginTop: 0 }}>Thank you — message received</h3>
        <p style={{ marginBottom: "1.5rem" }}>
          Our team will get back to you shortly. For anything urgent, call us on{" "}
          <strong style={{ color: "var(--text)" }}>0302753228</strong>.
        </p>
        <button
          type="button"
          className="df-btn df-btn--ghost"
          onClick={() => setSent(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="df-panel" onSubmit={handleSubmit} noValidate>
      <div className="df-grid df-grid--2" style={{ gap: "0 1.1rem" }}>
        <div className="df-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" required placeholder="Ama Mensah" />
        </div>
        <div className="df-field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" placeholder="Your organization" />
        </div>
      </div>

      <div className="df-grid df-grid--2" style={{ gap: "0 1.1rem" }}>
        <div className="df-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required placeholder="you@company.com" />
        </div>
        <div className="df-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" placeholder="+233 ..." />
        </div>
      </div>

      <div className="df-field">
        <label htmlFor="service">How can we help?</label>
        <select id="service" name="service" defaultValue="">
          <option value="" disabled>
            Select a service…
          </option>
          {solutions.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">Something else</option>
        </select>
      </div>

      <div className="df-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Tell us a little about your environment and what you're looking to achieve…"
        />
      </div>

      <button type="submit" className="df-btn df-btn--primary" style={{ width: "100%" }}>
        Send message <Icon name="arrow" size={18} />
      </button>
    </form>
  );
}
