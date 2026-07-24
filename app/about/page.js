import Link from "next/link";
import { icons } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata = {
  title: "About Us",
  description:
    "DataForta is a Ghana-based technology company delivering enterprise cybersecurity, satellite services, secure cloud and BPO — combining local expertise with world-class platforms.",
};

const values = [
  {
    icon: "shield",
    title: "Security first",
    text: "Every engagement starts from a defensive mindset — protecting your data, assets and people as if they were our own.",
  },
  {
    icon: "users",
    title: "People-centred",
    text: "Roughly 90% of breaches start with the end user, so we invest in awareness, training and human-layer controls.",
  },
  {
    icon: "globe",
    title: "Locally rooted",
    text: "Based in Accra and built for Africa, with the reach and platforms to secure operations anywhere.",
  },
  {
    icon: "spark",
    title: "Best-of-breed",
    text: "We partner with 29+ leading technology vendors to tailor the right stack for every client.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner">
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <span className="df-eyebrow">Who we are</span>
          <h1>
            Fortifying businesses across{" "}
            <span className="df-gradient-text">Africa and beyond</span>
          </h1>
          <p>
            DataForta is a technology company built to defend the modern
            enterprise — combining cybersecurity, satellite connectivity, secure
            cloud and business process outsourcing under one trusted roof.
          </p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          <div className="df-split" style={{ alignItems: "start" }}>
            <Reveal className="df-prose">
              <span className="df-eyebrow">Our story</span>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)", marginBottom: "1.25rem" }}>
                Security that lets you focus on growth
              </h2>
              <p>
                At DataForta, we safeguard and fortify businesses with smart,
                layered security. From protecting data and IT assets to defending
                against breaches and intrusions, we help organizations stay
                secure, resilient and running smoothly.
              </p>
              <p>
                We make it simple to keep your business safe. Our solutions
                protect your most valuable assets and information — giving you
                peace of mind against breaches, intrusions and cyber threats — so
                you can focus on what matters most: running and growing your
                business.
              </p>
              <p>
                Headquartered in Accra, Ghana, our team blends offensive and
                defensive expertise with deep operational experience across
                network, cloud, data and application security.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="df-panel df-panel--accent">
                <h3 style={{ marginTop: 0, marginBottom: "1.25rem" }}>
                  What sets us apart
                </h3>
                <ul className="df-checklist">
                  {[
                    "End-to-end coverage — from perimeter to endpoint to cloud",
                    "24/7 managed Security Operations Center",
                    "Offensive testing and defensive hardening in one team",
                    "Satellite connectivity for remote and critical sites",
                    "World-class BPO, engineering and data services",
                  ].map((t) => (
                    <li key={t}>
                      <Icon name="check" size={22} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="df-section df-section--tight">
        <div className="df-container">
          <Reveal className="df-section-head df-section-head--center">
            <span className="df-eyebrow">Our values</span>
            <h2>Principles that guide every engagement</h2>
          </Reveal>
          <div className="df-grid df-grid--4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 70}>
                <div className="df-card df-card--interactive">
                  <span className="df-card__icon">
                    <Icon path={icons[v.icon] || undefined} name={v.icon} size={26} />
                  </span>
                  <h3 style={{ fontSize: "1.15rem" }}>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="df-section df-section--tight">
        <div className="df-container">
          <div className="df-grid df-grid--2">
            <Reveal>
              <div className="df-panel">
                <span className="df-tag">Mission</span>
                <p className="df-lead" style={{ marginTop: "1.25rem", marginBottom: 0 }}>
                  To fortify every organization we serve — making advanced,
                  enterprise-grade security accessible, practical and resilient.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="df-panel">
                <span className="df-tag">Vision</span>
                <p className="df-lead" style={{ marginTop: "1.25rem", marginBottom: 0 }}>
                  A digital economy where businesses across Africa can innovate
                  and grow with complete confidence in their security.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
