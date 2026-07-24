import Link from "next/link";
import { partners } from "@/lib/data";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata = {
  title: "Partners",
  description:
    "DataForta partners with 29+ leading global technology vendors — including Palo Alto Networks, Fortinet, Microsoft, Veeam, Trend Micro and more — to build best-of-breed security stacks.",
};

// A short initials badge for each partner tile.
function initials(name) {
  const clean = name.replace(/\(.*?\)/g, "").trim();
  const parts = clean.split(/[\s/·]+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function PartnersPage() {
  return (
    <>
      <section className="df-pagehero">
        <div className="df-hero__grid-overlay" />
        <div className="df-container df-pagehero__inner">
          <div className="df-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Partners</span>
          </div>
          <span className="df-eyebrow">Our ecosystem</span>
          <h1>
            Backed by the world's{" "}
            <span className="df-gradient-text">leading technology</span>
          </h1>
          <p>
            We partner with {partners.length}+ best-of-breed vendors across
            security, networking, cloud and surveillance — so every solution we
            build uses the right tool for the job.
          </p>
        </div>
      </section>

      <section className="df-section">
        <div className="df-container">
          <Reveal className="df-section-head df-section-head--center">
            <span className="df-eyebrow">Technology partners</span>
            <h2>A curated stack of trusted platforms</h2>
            <p>
              From next-generation firewalls and endpoint protection to data
              resilience, identity and physical security — our partnerships let
              us tailor defence in depth to your environment.
            </p>
          </Reveal>

          <div className="df-partner-grid">
            {partners.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 45}>
                <div className="df-partner">
                  <span className="df-partner__logo-box">
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        className="df-partner__logo"
                        src={p.logo}
                        alt={`${p.name} logo`}
                        loading="lazy"
                      />
                    ) : (
                      <span className="df-partner__badge">{initials(p.name)}</span>
                    )}
                  </span>
                  <span className="df-partner__name">{p.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="df-section df-section--tight">
        <div className="df-container">
          <Reveal>
            <div className="df-cta">
              <h2>Become a DataForta partner</h2>
              <p>
                Are you a technology vendor or reseller looking to expand across
                Ghana and the wider region? Let's explore how we can work
                together.
              </p>
              <div className="df-cta__actions">
                <Link href="/contact" className="df-btn df-btn--primary">
                  Partner with us <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA
        title="Let's build your security stack"
        text="Tell us your priorities and we'll assemble the right combination of partner technologies and DataForta expertise."
      />
    </>
  );
}
