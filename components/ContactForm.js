"use client";

import { useState } from "react";
import { solutions } from "@/lib/data";
import Icon from "./Icon";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.error || "Something went wrong. Please try again."
        );
      }
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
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
      {/* honeypot — hidden from real users */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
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

      {error && (
        <p
          role="alert"
          style={{
            margin: "0 0 1rem",
            padding: "0.75rem 1rem",
            borderRadius: "8px",
            background: "rgba(138, 42, 58, 0.1)",
            border: "1px solid rgba(138, 42, 58, 0.3)",
            color: "var(--accent)",
            fontSize: "0.92rem",
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="df-btn df-btn--primary"
        style={{ width: "100%", opacity: sending ? 0.75 : 1 }}
        disabled={sending}
      >
        {sending ? "Sending…" : "Send message"}
        {!sending && <Icon name="arrow" size={18} />}
      </button>
    </form>
  );
}
