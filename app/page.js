import Link from "next/link";
import { solutions, partners, stats, icons } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SolutionCard from "@/components/SolutionCard";
import CTA from "@/components/CTA";

export default function HomePage() {
  const featured = solutions.slice(0, 6);
  // Split the roster into two rows that scroll in opposite directions.
  const mid = Math.ceil(partners.length / 2);
  const rowA = partners.slice(0, mid);
  const rowB = partners.slice(mid);
  const marqueeA = [...rowA, ...rowA];
  const marqueeB = [...rowB, ...rowB];

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="df-hero">
        <video
          className="df-hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="df-hero__scrim" />

        <div className="df-container df-hero__inner">
          <div className="df-hero__content">
            <span className="df-hero__badge">
              <span className="dot" /> Enterprise cybersecurity · Accra, Ghana
            </span>
            <h1>
              Fortify your <span className="df-gradient-text">digital frontier</span>
            </h1>
            <p className="df-hero__lead">
              DataForta safeguards your business end to end — from network and
              cloud security to 24/7 threat monitoring, satellite connectivity
              and world-class BPO.
            </p>
            <div className="df-hero__actions">
              <Link href="/solutions" className="df-btn df-btn--primary">
                Explore solutions <Icon name="arrow" size={18} />
              </Link>
              <Link href="/contact" className="df-btn df-btn--ghost">
                Book a consultation
              </Link>
            </div>

            <ul className="df-hero__meta">
              <li>
                <Icon path={icons.radar} size={18} /> Threat detection &amp; response
              </li>
              <li>
                <Icon path={icons.lock} size={18} /> Zero-trust security
              </li>
              <li>
                <Icon path={icons.satellite} size={18} /> Satellite connectivity
              </li>
            </ul>
          </div>
        </div>

        <a href="#solutions" className="df-hero__scroll" aria-label="Scroll to content">
          <span />
        </a>
      </section>

      {/* ---------------- Partner marquee ---------------- */}
      <section className="df-section df-section--tight">
        <div className="df-container">
          <p
            style={{
              textAlign: "center",
              color: "var(--text-dim)",
              fontSize: "0.85rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
              fontFamily: "var(--font-display)",
            }}
          >
            Powered by best-of-breed technology partners
          </p>
          <div className="df-marquee">
            <div className="df-marquee__track">
              {marqueeA.map((p, i) => (
                <span className="df-chip" key={i}>
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="df-chip__logo"
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                    />
                  ) : (
                    <span className="df-chip__dot" />
                  )}
                  {p.name}
                </span>
              ))}
            </div>
            <div className="df-marquee__track df-marquee__track--reverse">
              {marqueeB.map((p, i) => (
                <span className="df-chip" key={i}>
                  {p.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="df-chip__logo"
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                    />
                  ) : (
                    <span className="df-chip__dot" />
                  )}
                  {p.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Solutions ---------------- */}
      <section className="df-section" id="solutions">
        <div className="df-container">
          <Reveal className="df-section-head df-section-head--center">
            <span className="df-eyebrow">What we do</span>
            <h2>Security and technology, built to fortify</h2>
            <p>
              A complete portfolio covering your infrastructure, data,
              applications, people and connectivity — delivered by specialists
              and backed by leading platforms.
            </p>
          </Reveal>

          <div className="df-grid df-grid--3">
            {featured.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <SolutionCard solution={s} />
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/solutions" className="df-btn df-btn--ghost">
              View all {solutions.length} solutions <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="df-section df-section--tight">
        <div className="df-container">
          <Reveal>
            <div className="df-stats">
              {stats.map((s) => (
                <div className="df-stat" key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Why DataForta ---------------- */}
      <section className="df-section df-ink">
        <div className="df-container">
          <div className="df-split">
            <Reveal>
              <span className="df-eyebrow">Why DataForta</span>
              <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)", marginBottom: "1.25rem" }}>
                One partner across your entire security lifecycle
              </h2>
              <p className="df-lead" style={{ marginBottom: "1.5rem" }}>
                We combine deep local expertise with world-class technology to
                detect, defend and respond — so you can focus on growing your
                business with confidence.
              </p>
              <ul className="df-checklist">
                {[
                  "Penetration testing and continuous vulnerability management",
                  "Offensive and defensive expertise under one roof",
                  "Secure cloud design, migration and continuous hardening",
                  "Connectivity that reaches your most remote operations",
                ].map((t) => (
                  <li key={t}>
                    <Icon name="check" size={22} /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div className="df-grid df-grid--2">
                {[
                  { icon: "radar", t: "Detect", d: "Continuous monitoring surfaces threats before they land." },
                  { icon: "shieldUser", t: "Defend", d: "Layered controls across network, data, apps and people." },
                  { icon: "target", t: "Test", d: "Authorized attacks find weaknesses before adversaries do." },
                  { icon: "cloud", t: "Respond", d: "Rapid, expert response contains and recovers fast." },
                ].map((c) => (
                  <div className="df-card df-card--interactive" key={c.t}>
                    <span className="df-card__icon">
                      <Icon path={icons[c.icon]} size={26} />
                    </span>
                    <h3 style={{ fontSize: "1.1rem" }}>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <CTA />
    </>
  );
}
