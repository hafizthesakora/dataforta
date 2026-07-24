import Link from "next/link";
import { news } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata = {
  title: "News & Insights",
  description:
    "The latest from DataForta — company news, partnership announcements and cybersecurity insights from our team in Accra.",
};

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsPage() {
  const [featured, ...rest] = news;

  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner">
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>News</span>
          </div>
          <span className="df-eyebrow">Newsroom</span>
          <h1>
            News &amp; <span className="df-gradient-text">insights</span>
          </h1>
          <p>
            Announcements, partnership updates and practical perspectives on
            defending the modern enterprise.
          </p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          {/* Featured */}
          <Reveal>
            <article className="df-panel df-panel--accent" style={{ marginBottom: "2rem" }}>
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  alignItems: "center",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <span className="df-tag">{featured.category}</span>
                <span style={{ color: "var(--text-dim)", fontSize: "0.85rem" }}>
                  {fmtDate(featured.date)}
                </span>
              </div>
              <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)", marginBottom: "0.75rem" }}>
                {featured.title}
              </h2>
              <p className="df-lead" style={{ marginBottom: "1.5rem" }}>
                {featured.excerpt}
              </p>
              <Link href="/contact" className="df-card__more" style={{ paddingTop: 0 }}>
                Read more <Icon name="arrow" size={16} />
              </Link>
            </article>
          </Reveal>

          {/* Grid */}
          <div className="df-grid df-grid--3">
            {rest.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 70}>
                <article className="df-card df-card--interactive">
                  <div
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "center",
                      marginBottom: "1rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <span className="df-tag">{item.category}</span>
                    <span style={{ color: "var(--text-dim)", fontSize: "0.82rem" }}>
                      {fmtDate(item.date)}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "1.15rem" }}>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <span className="df-card__more">
                    Read more <Icon name="arrow" size={16} />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Stay ahead of the threat landscape"
        text="Subscribe to DataForta updates or reach out to discuss how the latest developments affect your organization."
        primary={{ href: "/contact", label: "Contact our team" }}
        secondary={{ href: "/solutions", label: "Explore solutions" }}
      />
    </>
  );
}
